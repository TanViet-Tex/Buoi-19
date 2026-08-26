const addProducts = async (product) => {
    const response = await fetch(`${BASE_URL}/products`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(product)
    })
    const data = await response.json();
    console.log(data);
}
addProducts({"id": "6","name": "Sản phẩm h","price": 200})