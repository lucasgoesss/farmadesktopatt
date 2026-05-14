import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { Sale } from "@workspace/api-client-react";

type SaleWithCustomer = Sale & { customerName?: string | null };

interface RecentSalesProps {
  sales: SaleWithCustomer[] | undefined;
}

export function RecentSales({ sales }: RecentSalesProps) {
  return (
    <Card className="col-span-2">
      <CardHeader>
        <CardTitle>Vendas Recentes</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {sales?.slice(0, 5).map((sale) => (
            <div
              key={sale.id}
              className="flex items-center justify-between border-b pb-4 last:border-0 last:pb-0"
            >
              <div>
                <p className="font-medium">
                  {sale.customerName ?? "Cliente não identificado"}
                </p>
                <p className="text-sm text-muted-foreground">
                  {new Date(sale.createdAt).toLocaleString("pt-BR")}
                </p>
              </div>
              <div className="font-bold text-primary">
                R${" "}
                {parseFloat(String(sale.total)).toLocaleString("pt-BR", {
                  minimumFractionDigits: 2,
                })}
              </div>
            </div>
          ))}
          {!sales?.length && (
            <p className="text-muted-foreground py-4 text-center">
              Nenhuma venda recente.
            </p>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
