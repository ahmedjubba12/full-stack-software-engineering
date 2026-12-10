import assert from "node:assert/strict";
import { AddressInfo } from "node:net";
import { after, before, describe, it } from "node:test";
import { INestApplication } from "@nestjs/common";
import { Test } from "@nestjs/testing";
import { AppModule } from "../src/app.module";

interface CommunityResponse {
  id: string;
  name: string;
  description: string;
  type: string;
  createdAt: string;
}

describe("Communities API", () => {
  let app: INestApplication;
  let baseUrl: string;
  let createdCommunity: CommunityResponse;

  before(async () => {
    const testingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = testingModule.createNestApplication();
    app.setGlobalPrefix("api");
    await app.listen(0, "127.0.0.1");

    const address = app.getHttpServer().address() as AddressInfo;
    baseUrl = `http://127.0.0.1:${address.port}`;
  });

  after(async () => {
    await app.close();
  });

  it("GET /api/communities returns an array", async () => {
    const response = await fetch(`${baseUrl}/api/communities`);

    assert.equal(response.status, 200);
    assert.deepEqual(await response.json(), []);
  });

  it("POST /api/communities creates a community and returns 201", async () => {
    const response = await fetch(`${baseUrl}/api/communities`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        name: "Dadaab Developers",
        description: "A group for people learning software development.",
        type: "public",
      }),
    });

    assert.equal(response.status, 201);
    createdCommunity = (await response.json()) as CommunityResponse;

    assert.ok(createdCommunity.id);
    assert.equal(createdCommunity.name, "Dadaab Developers");
    assert.equal(
      createdCommunity.description,
      "A group for people learning software development.",
    );
    assert.equal(createdCommunity.type, "public");
    assert.ok(Number.isNaN(Date.parse(createdCommunity.createdAt)) === false);
  });

  it("GET /api/communities/:id returns the requested community", async () => {
    const response = await fetch(
      `${baseUrl}/api/communities/${createdCommunity.id}`,
    );

    assert.equal(response.status, 200);
    assert.deepEqual(await response.json(), createdCommunity);
  });

  it("GET /api/communities?search= filters names without matching letter case", async () => {
    await fetch(`${baseUrl}/api/communities`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        name: "Reading Circle",
        description: "A group for readers.",
        type: "public",
      }),
    });

    const response = await fetch(
      `${baseUrl}/api/communities?search=DEVELOPERS`,
    );
    const results = (await response.json()) as CommunityResponse[];

    assert.equal(response.status, 200);
    assert.equal(results.length, 1);
    assert.equal(results[0].id, createdCommunity.id);
  });

  it("GET /api/communities/:id returns 404 when the ID is missing", async () => {
    const response = await fetch(
      `${baseUrl}/api/communities/not-a-real-community-id`,
    );

    assert.equal(response.status, 404);
  });

  it("POST /api/communities returns 400 for invalid input", async () => {
    const response = await fetch(`${baseUrl}/api/communities`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        name: " ",
        description: "Missing a valid name.",
        type: "public",
      }),
    });

    assert.equal(response.status, 400);
  });
});
