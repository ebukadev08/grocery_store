let productPrices = {};

/* =========================
   LOAD PRODUCTS
========================= */
$(function () {
  axios
    .get(productListApiUrl)
    .then(function (response) {
      const products = response.data;
      let options = '<option value="">--Select--</option>';
      productPrices = {};

      products.forEach((product) => {
        options += `<option value="${product.product_id}">${product.name}</option>`;
        productPrices[product.product_id] = parseFloat(product.price_per_unit);
      });

      $(".cart-product").html(options);
    })
    .catch(function (error) {
      console.error("Failed to load products", error);
      alert("Failed to load products");
    });
});

/* =========================
   ADD ROW
========================= */
$("#addMoreButton").on("click", function () {
  var row = $(".product-box .product-item").clone();
  row.find(".remove-row").removeClass("hideit");
  row.find(".product-price").val("0.0");
  row.find(".product-qty").val("1");
  row.find(".product-total").val("0.0");

  $(".product-box-extra").append(row);
  calculateValue(); // recalc total after adding
});

/* =========================
   REMOVE ROW
========================= */
$(document).on("click", ".remove-row", function () {
  $(this).closest(".row").remove();
  calculateValue();
});

/* =========================
   PRODUCT CHANGE
========================= */
$(document).on("change", ".cart-product", function () {
  const productId = $(this).val();
  const price = productPrices[productId] || 0;
  $(this).closest(".product-item").find(".product-price").val(price);
  calculateValue(); // recalc total immediately
});

/* =========================
   QUANTITY CHANGE
========================= */
$(document).on("input", ".product-qty", function () {
  calculateValue();
});

/* =========================
   SAVE ORDER
========================= */
$("#saveOrder").on("click", function () {
  const customerName = $("input[name='customerName']").val().trim();
  const grandTotal = parseFloat($("#product_grand_total").val());
  const orderDetails = [];

  if (!customerName) {
    alert("Customer name is required");
    return;
  }

  $(".product-item").each(function () {
    const productId = $(this).find(".cart-product").val();
    const qty = parseFloat($(this).find(".product-qty").val());
    const total = parseFloat($(this).find(".product-total").val());

    if (!productId || qty <= 0 || total <= 0) return;

    orderDetails.push({
      product_id: parseInt(productId),
      quantity: qty,
      total_price: total,
    });
  });

  if (orderDetails.length === 0) {
    alert("Please add at least one valid product");
    return;
  }

  const payload = {
    customer_name: customerName,
    grand_total: grandTotal,
    order_details: orderDetails,
  };

  callApi("POST", orderSaveApiUrl, payload, function () {
    window.location.href = "index.html";
  });
});
