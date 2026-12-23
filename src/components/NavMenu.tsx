import { ShoppingCart } from 'lucide-react';
import { useCart } from '../context/CartContext';

export function NavMenu({ activeId }: { activeId: string }) {
  const { totalQuantity, openCart, cartIconRef, cartPulseId, lastAddedQty } = useCart();

  const isHero = activeId === 'inicio';
  const showCart =
    !isHero && (activeId === 'grande-dia' || activeId === 'presentes' || totalQuantity > 0);

  if (!showCart) return null;

  return (
    <div
      className="pointer-events-none fixed inset-x-0 top-0 z-40"
      style={{ paddingTop: 'max(0.75rem, env(safe-area-inset-top))' }}
    >
      <div className="mx-auto flex max-w-5xl items-center justify-end px-4 sm:px-6">
        {/* Top-right cart button with dynamic impact bounce & warm champagne glow */}
        <div className="flex w-11 justify-end">
          <button
            ref={cartIconRef}
            type="button"
            onClick={openCart}
            aria-label={`Abrir carrinho, ${totalQuantity} ${totalQuantity === 1 ? 'item' : 'itens'}`}
            className="lux-circle-btn pointer-events-auto relative flex h-11 w-11 cursor-pointer items-center justify-center rounded-full text-brown-coffee"
          >
            {cartPulseId > 0 && (
              <>
                <span
                  key={`glow-${cartPulseId}`}
                  aria-hidden="true"
                  className="cart-impact-glow pointer-events-none absolute -inset-1.5 rounded-full border border-brown-light"
                  style={{
                    background:
                      'radial-gradient(circle, rgba(229, 213, 193, 0.72) 0%, rgba(177, 138, 104, 0.22) 55%, transparent 78%)',
                    boxShadow: '0 0 20px rgba(137, 100, 71, 0.35)',
                  }}
                />
                <span
                  key={`plus-${cartPulseId}`}
                  aria-hidden="true"
                  className="cart-plus-float pointer-events-none absolute -bottom-3 left-1/2 -translate-x-1/2 rounded-full border border-beige-champagne bg-brown-coffee px-1.5 py-0.5 text-[10px] font-bold tabular-nums text-pure-white shadow-sm"
                >
                  +{lastAddedQty}
                </span>
              </>
            )}

            <span
              key={`icon-${cartPulseId}`}
              className={
                cartPulseId > 0
                  ? 'cart-impact-bounce relative flex items-center justify-center'
                  : 'relative flex items-center justify-center'
              }
            >
              <ShoppingCart className="h-[19px] w-[19px]" strokeWidth={1.7} />
            </span>

            <span
              key={`badge-${cartPulseId}-${totalQuantity}`}
              data-cart-count={totalQuantity}
              className={`${
                cartPulseId > 0 ? 'cart-badge-pop ' : ''
              }absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-brown-coffee px-1 text-[11px] font-semibold tabular-nums text-pure-white shadow-sm`}
            >
              {totalQuantity}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
