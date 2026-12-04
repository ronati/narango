const assert = require("node:assert/strict");
const { test } = require("node:test");
const { Test } = require("@nestjs/testing");
const { NarangoModule, NarangoService } = require("@ronatilabs/narango");

test("the built Nest module can query ArangoDB", async () => {
  const moduleRef = await Test.createTestingModule({
    imports: [
      NarangoModule.register({ database: { url: "http://127.0.0.1:8529" } }),
    ],
  }).compile();

  try {
    const { db } = moduleRef.get(NarangoService);
    const cursor = await db.query("RETURN 1");
    assert.deepEqual(await cursor.all(), [1]);
  } finally {
    await moduleRef.close();
  }
});
