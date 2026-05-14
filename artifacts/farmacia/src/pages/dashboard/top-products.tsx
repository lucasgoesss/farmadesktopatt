import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { toArray } from "@/lib/utils";
import type { TopProduct } from "@workspace/api-client-react";

interface TopProductsProps {
  products: TopProduct[] | { data?: TopProduct[]; items?: TopProduct[]; results?: TopProduct[] } | undefined;
}

export function TopProducts({ products }: TopProductsProps) {
  const productsList = toArray(products);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Mais Vendidos</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {productsList.slice(0, 5).map((product) => (
            <div
              key={product.productId}
              className="flex items-center justify-between border-b pb-4 last:border-0 last:pb-0"
            >
              <div>
                <p className="font-medium text-sm">{product.productName}</p>
                <p className="text-xs text-muted-foreground">
                  {product.quantitySold} unid.
                </p>
              </div>
            </div>
          ))}
          {!productsList.length && (
            <p className="text-muted-foreground py-4 text-center">
              Nenhum dado disponível.
            </p>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
