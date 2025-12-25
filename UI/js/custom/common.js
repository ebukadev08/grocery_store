// ===== API URLS =====
var productListApiUrl = "http://127.0.0.1:5000/getProducts";
var uomListApiUrl = "http://127.0.0.1:5000/getUOM";
var productSaveApiUrl = "http://127.0.0.1:5000/insertProduct";
var productDeleteApiUrl = "http://127.0.0.1:5000/deleteProduct";
var orderListApiUrl = "http://127.0.0.1:5000/getAllOrders";
var orderSaveApiUrl = "http://127.0.0.1:5000/insertOrder";

// ===== COMMON API CALL =====
function callApi(method, url, data, callback) {
  axios({
    method: method,
    url: url,
    data: data,
    headers: {
      "Content-Type": "application/json",
    },
  })
    .then(function (response) {
      if (callback) callback(response.data);
    })
    .catch(function (error) {
      console.error("API Error:", error);
      alert(
        error.response?.data?.error ||
          "Something went wrong. Check backend logs."
      );
    })
}

// ===== ORDER TOTAL CALCULATION =====
function calculateValue() {
  let grandTotal = 0;

  $(".product-item").each(function () {
    const price = parseFloat($(this).find(".product-price").val()) || 0;
    const qty = parseFloat($(this).find(".product-qty").val()) || 0;

    const itemTotal = price * qty;

    $(this).find(".product-total").val(itemTotal.toFixed(2));

    grandTotal += itemTotal;
  });

  $("#product_grand_total").val(grandTotal.toFixed(2));
}

//To enable bootstrap tooltip globally
// $(function () {
//     $('[data-toggle="tooltip"]').tooltip()
// });
