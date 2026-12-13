import { test, expect, type Page } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import catalog from "../src/catalog/published.json" with { type: "json" };

const endpoint = "http://127.0.0.1:3099";
const mockImage = "/projetos/katallo/miniatura.webp";

async function checkA11y(page: Page) {
  const { violations } = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"]).analyze();
  expect(violations.map(v => ({ rule: v.id, targets: v.nodes.map(n => n.target) }))).toEqual([]);
}

test.beforeEach(async ({ context }) => {
  await context.route("**/*", route => {
    const request = route.request();
    const { origin, pathname } = new URL(request.url());
    if (origin === "http://127.0.0.1:4196") return route.continue();
    if (origin === endpoint && pathname === "/projects" && request.method() === "GET") {
      return route.fulfill({ json: catalog });
    }
    return route.abort();
  });
});

test("publicação, galeria, ampliação, Escape e devolução do foco", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator(".machine")).toHaveJSProperty("complete", true);
  await expect(page.locator(".work")).toHaveCount(6);
  await checkA11y(page);
  const open = page.getByRole("button", {name: /^Katallo/});
  await open.focus();
  await page.keyboard.press("Enter");
  await expect(page.getByRole("dialog")).toBeVisible();
  await expect(page.getByRole("link", {name:"Visitar site"})).toHaveAttribute("href","https://katallo.com.br/");
  await expect(page.getByRole("link", {name:"Ver arquitetura"})).toHaveAttribute("href",/katallo-architecture-case/);
  await page.keyboard.press("ArrowLeft");
  await expect(page.locator(".counter")).toHaveText("6 / 6");
  await page.getByRole("button",{name:"Próxima imagem"}).click();
  await expect(page.locator(".counter")).toHaveText("1 / 6");
  await page.getByText("Tecnologias (", { exact: false }).click();
  await checkA11y(page);
  await page.getByRole("button",{name:"Ampliar"}).click();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("button",{name:"Ampliar"})).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(open).toBeFocused();
});

test("as 43 imagens locais abrem nos dois grupos", async ({ page }) => {
  await page.goto("/");
  let count = 0;
  for (const category of ["Trabalhos", "Estudos"]) {
    await page.getByRole("button", { name: new RegExp(category) }).click();
    const projects = page.locator(".work");
    await expect(projects).toHaveCount(category === "Estudos" ? 2 : 6);
    for (const work of await projects.all()) {
      await work.click();
      const total = Number((await page.locator(".counter").innerText()).split("/")[1]);
      for (let index = 0; index < total; index++) {
        await page.locator(".case-screen img").evaluate((image: HTMLImageElement) => image.decode());
        await page.keyboard.press("ArrowRight");
        count++;
      }
      await page.getByRole("button", {name:"Fechar projeto"}).click();
    }
  }
  expect(count).toBe(43);
});

test("menu móvel, links técnicos, teclado e contato", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const menu = page.getByRole("button",{name:"Menu"});
  await menu.click();
  await page.keyboard.press("Escape");
  await expect(menu).toBeFocused();
  await menu.click();
  await page.getByRole("link",{name:"Experiência",exact:true}).click();
  await expect(page).toHaveURL(/#skills/);
  await expect(menu).toHaveAttribute("aria-expanded","false");
  await page.getByRole("link",{name:"Ver experiência: Dados"}).click();
  await expect(page.getByRole("button",{name:"Dados",exact:true})).toHaveAttribute("aria-expanded","true");
  await page.getByRole("button",{name:"Serviços",exact:true}).click();
  await expect(page.locator("#layer-1")).toBeVisible();
  await page.getByRole("link",{name:"Voltar ao início"}).click();
  await expect(page).toHaveURL(/#home/);
  await checkA11y(page);
  await expect(page.getByRole("contentinfo").getByRole("link",{name:"LinkedIn"})).toHaveAttribute("href",/lucassouza-js/);
});

test("catálogo resiliente: falha, nova tentativa, itens novos e lista vazia", async ({ page }) => {
  let step = 0;
  await page.route(endpoint + "/projects", route => {
    if (step === 0) return route.fulfill({status:503});
    if (step === 1) return route.fulfill({json:[{_id:"demo", title:"Teste",description:"Novo projeto",liveUrl:"about:blank"}]});
    return route.fulfill({json:[]});
  });
  await page.goto("/");
  await expect(page.locator(".cache-note")).toBeVisible();
  await expect(page.locator(".work")).toHaveCount(6);
  step = 1;
  await page.getByRole("button",{name:"Atualizar"}).click();
  await page.getByRole("button",{name:/^Teste/}).click();
  await expect(page.locator("dialog")).toBeVisible();
  await expect(page.getByRole("link",{name:"Visitar site"})).toHaveCount(0);
  step = 2;
  await page.reload();
  await expect(page.getByText(/Ainda não há projetos/)).toBeVisible();
});

test("painel isolado: login, busca, capa, galeria, criar, editar, excluir, sair", async ({ page }) => {
  let login = false;
  let work = { _id: "demo", title: "Teste", description: "Descrição local", type: "learning",
    technologies: ["React"], image: mockImage, images:[], liveUrl: "katallo.com.br" };
  let deleted = false;
  const calls: string[] = [];
  await page.route(endpoint + "/**", route => {
    const req = route.request();
    const path = new URL(req.url()).pathname;
    const key = req.method() + " " + path;
    calls.push(key);
    if (key === "POST /auth/login") return login ? route.fulfill({json:{token:"fake-local-token"}}) : route.fulfill({status:401});
    if (req.headers().authorization !== "Bearer fake-local-token") return route.fulfill({status:401});
    if (key === "GET /projects") return route.fulfill({json: deleted ? [] : [work]});
    if (key === "GET /projects/demo") return route.fulfill({json: work});
    if (key === "POST /projects/upload-image") return route.fulfill({json:{imageUrl:mockImage,imagePublicId:"local-cover"}});
    if (key === "POST /projects/upload-images") return route.fulfill({json:{images:[{imageUrl:mockImage,imagePublicId:"local-image"}]}});
    if (key === "POST /projects" || key === "PUT /projects/demo") {
      work = {...work,...req.postDataJSON()};
      return route.fulfill({json: work});
    }
    if (key === "DELETE /projects/demo") { deleted = true; return route.fulfill({json:{}}); }
    return route.abort();
  });
  await page.goto("/painel");
  await expect(page.getByRole("heading",{name:"Entrar no painel"})).toBeVisible();
  await checkA11y(page);
  await page.locator("[name=username]").fill("editor");
  await page.locator("[name=password]").fill("apenas-teste");
  await page.getByRole("button",{name:"Entrar"}).click();
  await expect(page.getByRole("alert")).toBeVisible();
  login = true;
  await page.getByRole("button",{name:"Entrar"}).click();
  await page.getByRole("searchbox").fill("impossível");
  await expect(page.getByRole("button",{name:"Editar Teste"})).toHaveCount(0);
  await page.getByRole("button",{name:"Limpar busca"}).click();
  await page.getByRole("button",{name:"Novo projeto"}).click();
  await page.locator("[name=title]").fill("Novo");
  await page.locator("textarea[name=description]").fill("Descrição simulada");
  await page.locator("[name=technologies]").fill("TypeScript, Node.js");
  await page.getByLabel("Escolher capa").setInputFiles("public/projetos/katallo/miniatura.webp");
  await page.getByLabel("Adicionar imagens").setInputFiles("public/projetos/katallo/1.webp");
  await page.getByRole("button",{name:"Adicionar projeto"}).click();
  await page.getByRole("button",{name:"Editar Novo"}).click();
  await page.locator("[name=title]").fill("Editado");
  await page.getByRole("button",{name:"Salvar alterações"}).click();
  await page.getByRole("button",{name:"Editar Editado"}).click();
  await page.getByRole("button",{name:"Excluir projeto"}).click();
  await page.getByRole("button",{name:"Excluir",exact:true}).click();
  await expect(page.getByText("Projeto excluído.")).toBeVisible();
  await page.getByRole("button",{name:"Sair"}).click();
  await expect(page.getByRole("heading",{name:"Entrar no painel"})).toBeVisible();
  expect(calls).toEqual(expect.arrayContaining(["POST /projects/upload-image","POST /projects/upload-images",
    "POST /projects", "PUT /projects/demo", "DELETE /projects/demo"]));
});
