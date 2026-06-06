import type { Product } from "@/data/store";
import { formatCurrency } from "@/lib/currency";

export interface CartItem {
  readonly productId: string;
  readonly quantity: number;
}

export function buildWhatsAppUrl(phone: string, message: string): string {
  const normalizedPhone = phone.replace(/[^\d]/g, "");
  const encodedMessage = encodeURIComponent(message);

  return `https://wa.me/${normalizedPhone}?text=${encodedMessage}`;
}

export function buildProductMessage(product: Product): string {
  return [
    "Hola, quiero comprar este producto:",
    "",
    `- Producto: ${product.name}`,
    `- Precio: ${formatCurrency(product.price)}`,
    "",
    "¿Me confirmas disponibilidad y forma de pago?",
  ].join("\n");
}

export function buildCartMessage(
  items: readonly CartItem[],
  productMap: ReadonlyMap<string, Product>,
): string {
  const lines: string[] = [
    "Hola, quiero finalizar este pedido:",
    "",
  ];

  let total = 0;

  items.forEach((item, index) => {
    const product = productMap.get(item.productId);

    if (!product) {
      return;
    }

    const subtotal = product.price * item.quantity;
    total += subtotal;

    lines.push(
      `${index + 1}. ${product.name}`,
      `   Cantidad: ${item.quantity}`,
      `   Subtotal: ${formatCurrency(subtotal)}`,
      "",
    );
  });

  lines.push(`Total estimado: ${formatCurrency(total)}`, "");
  lines.push("Quedo atento para coordinar pago y entrega.");

  return lines.join("\n");
}
