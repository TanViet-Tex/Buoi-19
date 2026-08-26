const main = async () => {
    try {
        console.log("--- BÀI 1 ---");
        await getAllProducts();

        console.log("\n--- BÀI 2 ---");
        await getProductById(3);

        console.log("\n--- BÀI 3 ---");
        await safeFetch(`${BASE_URL}/products/9999`);
        await safeFetch("http://localhost:9999/products");

        console.log("\n--- BÀI 4 ---");
        await addProducts({ "id": "6", "name": "Sản phẩm h", "price": 200 });

        console.log("\n--- BÀI 5 ---");
        await updateProduct("6", { "price": 2000 });

        console.log("\n--- BÀI 6 ---");
        await deleteProduct("6");

        console.log("\n--- KIỂM TRA LẠI ---");
        await getAllProducts();
    } catch (error) {
        console.error("Lỗi chương trình:", error.message);
    }
};

main();