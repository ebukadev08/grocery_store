function formatDate(dateString) {
  const date = new Date(dateString);
  return date.toLocaleString();
}

$(function () {
  axios.get(orderListApiUrl)
    .then(function (response) {
      const orders = response.data;
      let table = "";
      let totalCost = 0;

      if (!orders || orders.length === 0) {
        $("table tbody").html(
          "<tr><td colspan='4' class='text-center'>No orders found</td></tr>"
        );
        return;
      }

      orders.forEach(order => {
        const total = parseFloat(order.total || 0);
        totalCost += total;

        table += `
          <tr>
            <td>${formatDate(order.datetime)}</td>
            <td>${order.order_id}</td>
            <td>${order.customer_name}</td>
            <td>${total.toFixed(2)} Rs</td>
          </tr>
        `;
      });

      table += `
        <tr>
          <td colspan="3" style="text-align: end"><b>Total</b></td>
          <td><b>${totalCost.toFixed(2)} Rs</b></td>
        </tr>
      `;

      $("table tbody").html(table);
    })
    .catch(function (error) {
      console.error("Failed to load orders:", error);
      $("table tbody").html(
        "<tr><td colspan='4' class='text-center text-danger'>Failed to load orders</td></tr>"
      );
    });
});
