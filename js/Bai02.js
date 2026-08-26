
const getProductById = async (id) => {
    const response = await fetch(`${BASE_URL}/products/${id}`, {
        method: "GET"
    })
    if (response.status === 404) {
        throw new Error("Không tìm thấy sản phẩm");
    }
    const data = await response.json();
    console.log(data);

}

getProductById(3)
