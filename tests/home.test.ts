import { execFileSync, spawn, type ChildProcess } from "node:child_process";
import { createServer } from "node:net";
import { afterAll, beforeAll, describe, expect, it } from "vitest";

const host = "127.0.0.1";
let baseUrl: string;
let serverProcess: ChildProcess | undefined;

async function findAvailablePort() {
  const server = createServer();

  await new Promise<void>((resolve, reject) => {
    server.once("error", reject);
    server.listen(0, host, resolve);
  });

  const address = server.address();
  if (!address || typeof address === "string") {
    server.close();
    throw new Error("Não foi possível reservar uma porta para o servidor.");
  }

  await new Promise<void>((resolve, reject) => {
    server.close((error) => (error ? reject(error) : resolve()));
  });

  return address.port;
}

async function waitForServer() {
  const deadline = Date.now() + 60_000;

  while (Date.now() < deadline) {
    if (
      serverProcess?.exitCode !== null &&
      serverProcess?.exitCode !== undefined
    ) {
      throw new Error(
        `O servidor Next.js encerrou com código ${serverProcess.exitCode}.`,
      );
    }

    try {
      await fetch(baseUrl);
      return;
    } catch {
      await new Promise((resolve) => setTimeout(resolve, 250));
    }
  }

  throw new Error("O servidor Next.js não iniciou dentro do tempo esperado.");
}

describe("servidor de produção", () => {
  beforeAll(async () => {
    execFileSync("npm", ["run", "build"], { stdio: "inherit" });

    const port = await findAvailablePort();
    baseUrl = `http://${host}:${port}`;
    serverProcess = spawn(
      process.execPath,
      [
        "node_modules/next/dist/bin/next",
        "start",
        "-H",
        host,
        "-p",
        String(port),
      ],
      { stdio: "inherit" },
    );

    await waitForServer();
  }, 180_000);

  afterAll(async () => {
    if (!serverProcess || serverProcess.exitCode !== null) return;

    await new Promise<void>((resolve) => {
      const forceKillTimer = setTimeout(() => {
        serverProcess.kill("SIGKILL");
        resolve();
      }, 3_000);

      serverProcess.once("exit", () => {
        clearTimeout(forceKillTimer);
        resolve();
      });
      serverProcess.kill("SIGTERM");
    });
  });

  it("retorna 200 na home e mostra Em construção", async () => {
    const response = await fetch(baseUrl);
    const html = await response.text();

    expect(response.status).toBe(200);
    expect(html).toMatch(
      /<div class="construction-badge">(?:(?!<\/div>).)*?Em construção<\/div>/s,
    );
  });

  it("retorna 404 para um endereço inexistente", async () => {
    const response = await fetch(`${baseUrl}/endereco-que-nao-existe`);

    expect(response.status).toBe(404);
  });
});
