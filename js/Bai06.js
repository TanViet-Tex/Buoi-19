const deleteProduct = async (id, deleteProduct) => {
    const response = await fetch(`${BASE_URL}/products/${id}`, {
        method: "DELETE",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(deleteProduct)
    })
    const data = await response.json();
    console.log(data);
}
deleteProduct(6);
getAllProducts()