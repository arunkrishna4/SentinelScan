const { db } = require("./src/config/firebase");

async function test() {
    const collections = await db.listCollections();

    console.log(collections.map(c => c.id));
}

test();