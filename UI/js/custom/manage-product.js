var productModal = $("#productModal");

/* =========================
   LOAD PRODUCTS
========================= */
function loadProducts() {
  axios
    .get(productListApiUrl)
    .then(function (response) {
      const products = response.data;
      let table = "";

      if (!response || response.length === 0) {
        $("table tbody").html(
          "<tr><td colspan='4' class='text-center'>No products found</td></tr>"
        );
        return;
      }

      products.forEach((product) => {
        table += `
          <tr data-id="${product.product_id}" data-name="${product.name}">
            <td>${product.name}</td>
            <td>${product.uom_name}</td>
            <td>${product.price_per_unit}</td>
            <td>
              <span class="btn btn-xs btn-danger delete-product">Delete</span>
            </td>
          </tr>
        `;
      });

      $("table tbody").html(table);
    })
    .catch(function () {
      alert("Failed to load products");
    });
}

$(document).ready(function () {
  loadProducts();
});

$(function () {
  loadProducts();
});

$("#saveProduct").on("click", function () {
  var data = $("#productForm").serializeArray();
  var requestPayload = {
    product_name: null,
    uom_id: null,
    price_per_unit: null,
  };

  data.forEach(function (element) {
    if (element.name === "name") requestPayload.product_name = element.value;
    if (element.name === "uoms") requestPayload.uom_id = element.value;
    if (element.name === "price") requestPayload.price_per_unit = element.value;
  });

  // Basic validation
  if (
    !requestPayload.product_name ||
    !requestPayload.uom_id ||
    !requestPayload.price_per_unit
  ) {
    alert("Please fill all fields");
    return;
  }

  callApi(
    "POST",
    productSaveApiUrl,
    requestPayload,
    function () {
      productModal.modal("hide");
      loadProducts();
    }
  );
});


$(document).on("click", ".delete-product", function () {
  var tr = $(this).closest("tr");
  var productId = tr.data("id");
  var productName = tr.data("name");

  if (!confirm("Are you sure to delete " + productName + "?")) return;

  callApi(
    "POST",
    productDeleteApiUrl,
    { product_id: productId },
    $(this),
    function () {
      tr.remove();
    }
  );
});

productModal.on("hide.bs.modal", function () {
  $("#productForm")[0].reset();
  productModal.find(".modal-title").text("Add New Product");
});

productModal.on("show.bs.modal", function () {
  $.get(uomListApiUrl)
    .done(function (response) {
      let options = '<option value="">--Select--</option>';
      response.forEach(function (uom) {
        options += `<option value="${uom.uom_id}">${uom.uom_name}</option>`;
      });
      $("#uoms").html(options);
    })
    .fail(function () {
      alert("Failed to load units of measurement");
    });
});
