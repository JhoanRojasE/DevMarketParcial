export default function Cart({ cart, increaseQty, decreaseQty, removeProduct }) {

  const totalCart = cart.reduce(
    (acc, item) => acc + item.price * item.qty,
    0
  );

  return (
    <div className="pt-32 px-6 max-w-5xl mx-auto">

      <h1 className="text-4xl font-bold mb-10">
        Carrito de Compras
      </h1>

      {cart.length === 0 ? (
        <p className="text-gray-500 text-lg">
          Tu carrito está vacío
        </p>
      ) : (
        <div className="space-y-6">

          {cart.map(item => {

            const totalProduct = item.price * item.qty;

            return (
              <div
                key={item.id}
                className="flex items-center justify-between border p-4 rounded-xl bg-white shadow"
              >

                {/* INFO PRODUCTO */}
                <div className="flex items-center gap-4 w-1/3">

                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-16 h-16 object-contain"
                  />

                  <div>
                    <h2 className="font-semibold text-sm">
                      {item.title}
                    </h2>

                    <p className="text-gray-600">
                      Precio: ${item.price}
                    </p>
                  </div>
                </div>

                {/* CANTIDAD */}
                <div className="flex items-center gap-3">

                  <button
                    onClick={() => decreaseQty(item.id)}
                    className="bg-gray-200 px-3 py-1 rounded"
                  >
                    -
                  </button>

                  <span className="font-semibold">
                    {item.qty}
                  </span>

                  <button
                    onClick={() => increaseQty(item.id)}
                    className="bg-gray-200 px-3 py-1 rounded"
                  >
                    +
                  </button>

                </div>

                {/* TOTAL PRODUCTO */}
                <div className="font-semibold w-24 text-right">
                  ${totalProduct.toFixed(2)}
                </div>

                {/* ELIMINAR */}
                <button
                  onClick={() => removeProduct(item.id)}
                  className="text-red-500 hover:text-red-700"
                >
                  Eliminar
                </button>

              </div>
            );
          })}

          {/* TOTAL CARRITO */}
          <div className="flex justify-between items-center border-t pt-6">

            <h2 className="text-2xl font-bold">
              Total:
            </h2>

            <span className="text-2xl font-bold">
              ${totalCart.toFixed(2)}
            </span>

          </div>

          {/* BOTON COMPRAR */}
          <div className="flex justify-end">

            <a
              href="https://registro.wompi.co/es/onboarding/aggregator?utm_source=google&utm_medium=cpc&utm_campaign=BANCOLOMBIA_PSN_AON_SEM_PEF_CPA_CONVERSION_WOMPI_WOMPI_CT_MDO01080_C106505_001&utm_content=BANCOLOMBIA_MEDIOSDEPAGO&gad_source=1&gad_campaignid=12244221020&gbraid=0AAAAABsWyq9WAzdJFtNIu_ULDnZotaOVk&gclid=CjwKCAjw1N7NBhAoEiwAcPchpziq9PSPHGG_E5WHWG8Xn04tA9IGJkDCIE0dfLEauDy0F1ZOBM4hrRoCNDgQAvD_BwE"
              target="_blank"
              rel="noreferrer"
              className="bg-black text-white! font-semibold px-8 py-3 rounded-xl hover:bg-gray-800 hover:scale-105 transition-all duration-200"
            >
              Comprar
            </a>

          </div>

        </div>
      )}
    </div>
  );
}

