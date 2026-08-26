const updateProduct = async (id, updatedFields) => {
    const response = await fetch(`${BASE_URL}/products/${id}`, {
        method: "PATCH",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(updatedFields)
    })
    const data = await response.json();
    console.log(data);
}
updateProduct(6,{"price": 2000})