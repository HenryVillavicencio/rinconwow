"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";

import {
  categories,
  products,
  storeConfig,
  type CategoryId,
  type Product,
} from "@/data/store";
import { formatCurrency } from "@/lib/currency";
import {
  buildCartMessage,
  buildProductMessage,
  buildWhatsAppUrl,
  type CartItem,
} from "@/lib/whatsapp";

const storageKey = "riconwow-cart";

type FilterId = CategoryId | "all";

function readStoredCart(): CartItem[] {
  if (typeof window === "undefined") {
    return [];
  }

  const rawValue = window.localStorage.getItem(storageKey);

  if (!rawValue) {
    return [];
  }

  try {
    const parsedValue: unknown = JSON.parse(rawValue);

    if (!Array.isArray(parsedValue)) {
      return [];
    }

    return parsedValue.flatMap((entry): CartItem[] => {
      if (
        typeof entry !== "object" ||
        entry === null ||
        !("productId" in entry) ||
        !("quantity" in entry)
      ) {
        return [];
      }

      const productId = entry.productId;
      const quantity = entry.quantity;

      if (typeof productId !== "string" || typeof quantity !== "number" || quantity < 1) {
        return [];
      }

      return [{ productId, quantity }];
    });
  } catch {
    return [];
  }
}

function getItemQuantity(items: readonly CartItem[], productId: string): number {
  return items.find((item) => item.productId === productId)?.quantity ?? 0;
}

function ProductCard({
  product,
  onAdd,
  whatsappUrl,
  quantity,
}: Readonly<{
  product: Product;
  onAdd: (productId: string) => void;
  whatsappUrl: string;
  quantity: number;
}>): React.JSX.Element {
  return (
    <article className="product-card">
      <div className="product-image-shell">
        <Image
          className="product-image"
          src={product.imageUrl}
          alt={product.name}
          fill
          sizes="(max-width: 860px) 100vw, (max-width: 1120px) 50vw, 33vw"
        />
        <span className="product-badge">{product.badge}</span>
      </div>

      <div className="product-body">
        <div className="product-copy">
          <p className="product-category">
            {categories.find((category) => category.id === product.category)?.label ?? "Colección"}
          </p>
          <h3>{product.name}</h3>
          <p>{product.description}</p>
        </div>

        <ul className="product-details" aria-label={`Detalles de ${product.name}`}>
          {product.details.map((detail) => (
            <li key={detail}>{detail}</li>
          ))}
        </ul>

        <div className="product-footer">
          <div>
            <span className="eyebrow">Precio</span>
            <strong>{formatCurrency(product.price)}</strong>
          </div>

          {quantity > 0 ? <span className="cart-count">En carrito: {quantity}</span> : null}
        </div>

        <div className="product-actions">
          <button type="button" className="button button-secondary" onClick={() => onAdd(product.id)}>
            Agregar
          </button>
          <a
            className="button button-whatsapp"
            href={whatsappUrl}
            target="_blank"
            rel="noreferrer"
          >
            Comprar por WhatsApp
          </a>
        </div>
      </div>
    </article>
  );
}

export function StorefrontPage(): React.JSX.Element {
  const [selectedFilter, setSelectedFilter] = useState<FilterId>("all");
  const [cartItems, setCartItems] = useState<CartItem[]>([]);

  useEffect(() => {
    setCartItems(readStoredCart());
  }, []);

  useEffect(() => {
    window.localStorage.setItem(storageKey, JSON.stringify(cartItems));
  }, [cartItems]);

  const productMap = useMemo(
    () => new Map(products.map((product) => [product.id, product] as const)),
    [],
  );

  const filteredProducts = useMemo(() => {
    if (selectedFilter === "all") {
      return products;
    }

    return products.filter((product) => product.category === selectedFilter);
  }, [selectedFilter]);

  const cartSummary = useMemo(() => {
    const enrichedItems = cartItems.flatMap((item) => {
      const product = productMap.get(item.productId);

      if (!product) {
        return [];
      }

      return [{ product, quantity: item.quantity }];
    });

    const total = enrichedItems.reduce(
      (currentTotal, item) => currentTotal + item.product.price * item.quantity,
      0,
    );

    const count = enrichedItems.reduce((currentCount, item) => currentCount + item.quantity, 0);

    return {
      items: enrichedItems,
      total,
      count,
    };
  }, [cartItems, productMap]);

  const cartWhatsAppUrl = useMemo(() => {
    const message = buildCartMessage(cartItems, productMap);
    return buildWhatsAppUrl(storeConfig.whatsappPhone, message);
  }, [cartItems, productMap]);

  const generalWhatsAppUrl = useMemo(
    () =>
      buildWhatsAppUrl(
        storeConfig.whatsappPhone,
        "Hola, quiero recibir asesoría para elegir un producto.",
      ),
    [],
  );

  const handleAddToCart = (productId: string): void => {
    setCartItems((currentItems) => {
      const existingItem = currentItems.find((item) => item.productId === productId);

      if (!existingItem) {
        return [...currentItems, { productId, quantity: 1 }];
      }

      return currentItems.map((item) =>
        item.productId === productId ? { ...item, quantity: item.quantity + 1 } : item,
      );
    });
  };

  const handleQuantityChange = (productId: string, nextQuantity: number): void => {
    setCartItems((currentItems) => {
      if (nextQuantity <= 0) {
        return currentItems.filter((item) => item.productId !== productId);
      }

      return currentItems.map((item) =>
        item.productId === productId ? { ...item, quantity: nextQuantity } : item,
      );
    });
  };

  return (
    <main className="storefront">
      <div className="ambient ambient-left" />
      <div className="ambient ambient-right" />

      <section className="hero-shell">
        <header className="topbar">
          <div>
            <span className="eyebrow">{storeConfig.tagline}</span>
            <p className="brand-mark">{storeConfig.brandName}</p>
          </div>

          <nav className="top-links" aria-label="Acciones principales">
            <a href="#catalogo">Catálogo</a>
            <a href="#carrito">Carrito</a>
            <a className="button button-ghost" href={generalWhatsAppUrl} target="_blank" rel="noreferrer">
              Hablar por WhatsApp
            </a>
          </nav>
        </header>

        <div className="hero-grid">
          <div className="hero-copy">
            <span className="hero-kicker">Colección curada</span>
            <h1>{storeConfig.headline}</h1>
            <p>{storeConfig.subheadline}</p>

            <div className="hero-actions">
              <a className="button button-primary" href="#catalogo">
                Ver catálogo
              </a>
              <a className="button button-whatsapp" href={generalWhatsAppUrl} target="_blank" rel="noreferrer">
                Asesoría por WhatsApp
              </a>
            </div>

            <div className="hero-metrics">
              <div>
                <strong>6</strong>
                <span>Productos listos</span>
              </div>
              <div>
                <strong>1 clic</strong>
                <span>Checkout por WhatsApp</span>
              </div>
              <div>
                <strong>24h</strong>
                <span>Respuesta estimada</span>
              </div>
            </div>
          </div>

          <div className="hero-highlight">
            <div className="hero-card">
              <span className="eyebrow">Compra guiada</span>
              <h2>Una tienda hecha para vender y conversar.</h2>
              <p>
                Cada producto tiene salida directa a WhatsApp y el carrito consolida tu pedido para
                cerrar la compra con atención humana.
              </p>
            </div>

            <div className="hero-list">
              <div>
                <span>01</span>
                <p>Explora categorías limpias y fáciles de recorrer.</p>
              </div>
              <div>
                <span>02</span>
                <p>Agrega productos al carrito sin salir de la página.</p>
              </div>
              <div>
                <span>03</span>
                <p>Envía el pedido en WhatsApp con cantidades y total estimado.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="catalog-shell" id="catalogo">
        <div className="section-heading">
          <div>
            <span className="eyebrow">Catálogo</span>
            <h2>Piezas con estética sobria y uso diario.</h2>
          </div>

          <div className="filter-row" role="tablist" aria-label="Filtrar catálogo">
            <button
              type="button"
              className={selectedFilter === "all" ? "filter-pill active" : "filter-pill"}
              onClick={() => setSelectedFilter("all")}
            >
              Todo
            </button>
            {categories.map((category) => (
              <button
                key={category.id}
                type="button"
                className={selectedFilter === category.id ? "filter-pill active" : "filter-pill"}
                onClick={() => setSelectedFilter(category.id)}
              >
                {category.label}
              </button>
            ))}
          </div>
        </div>

        <div className="catalog-layout">
          <div className="product-grid">
            {filteredProducts.map((product) => {
              const message = buildProductMessage(product);
              const whatsappUrl = buildWhatsAppUrl(storeConfig.whatsappPhone, message);

              return (
                <ProductCard
                  key={product.id}
                  product={product}
                  onAdd={handleAddToCart}
                  quantity={getItemQuantity(cartItems, product.id)}
                  whatsappUrl={whatsappUrl}
                />
              );
            })}
          </div>

          <aside className="cart-panel" id="carrito">
            <div className="cart-panel-head">
              <div>
                <span className="eyebrow">Tu carrito</span>
                <h2>{cartSummary.count} artículo(s)</h2>
              </div>
              <p>Se guarda en este navegador para que no pierdas tu selección.</p>
            </div>

            {cartSummary.items.length > 0 ? (
              <div className="cart-items">
                {cartSummary.items.map(({ product, quantity }) => (
                  <div key={product.id} className="cart-item">
                    <div>
                      <strong>{product.name}</strong>
                      <p>{formatCurrency(product.price)}</p>
                    </div>

                    <div className="cart-controls">
                      <button
                        type="button"
                        onClick={() => handleQuantityChange(product.id, quantity - 1)}
                      >
                        -
                      </button>
                      <span>{quantity}</span>
                      <button
                        type="button"
                        onClick={() => handleQuantityChange(product.id, quantity + 1)}
                      >
                        +
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="cart-empty">
                <p>
                  Agrega productos desde el catálogo y arma un pedido para enviarlo en WhatsApp en
                  un solo paso.
                </p>
              </div>
            )}

            <div className="cart-summary">
              <div>
                <span>Total estimado</span>
                <strong>{formatCurrency(cartSummary.total)}</strong>
              </div>
              <a
                className={
                  cartSummary.items.length > 0
                    ? "button button-whatsapp button-full"
                    : "button button-disabled button-full"
                }
                href={cartSummary.items.length > 0 ? cartWhatsAppUrl : undefined}
                target="_blank"
                rel="noreferrer"
                aria-disabled={cartSummary.items.length === 0}
              >
                Finalizar por WhatsApp
              </a>
            </div>
          </aside>
        </div>
      </section>

      <section className="benefits-shell">
        <div className="benefit-card">
          <span className="eyebrow">Experiencia</span>
          <h2>Simple de administrar, fácil de convertir.</h2>
          <p>
            El catálogo vive en archivos locales tipados, así que puedes editar productos rápido y
            seguir escalando después a un CMS o base de datos.
          </p>
        </div>

        <div className="benefit-list">
          <article>
            <span>01</span>
            <h3>Catálogo editable</h3>
            <p>Actualiza nombres, precios, imágenes y categorías desde el código.</p>
          </article>
          <article>
            <span>02</span>
            <h3>Compra conversacional</h3>
            <p>El cliente puede consultar un producto o cerrar todo el pedido desde el carrito.</p>
          </article>
          <article>
            <span>03</span>
            <h3>Base para crecer</h3>
            <p>La estructura ya queda preparada para sumar pagos, admin o inventario luego.</p>
          </article>
        </div>
      </section>
    </main>
  );
}
