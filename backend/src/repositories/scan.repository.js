const { db } = require("../config/firebase");

async function saveScan(scanData) {

    const docRef = await db.collection("scans").add(scanData);

    return docRef.id;
}

async function getUserScans(userId) {
    const snapshot = await db
        .collection("scans")
        .where("userId", "==", userId)
        .orderBy("scan.createdAt", "desc")
        .get();

    return snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
    }));
}

module.exports = { saveScan, getUserScans };
