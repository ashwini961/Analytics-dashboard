"use client";

import { memo, useState } from "react";
import Image from "next/image";
import { X, Search } from "lucide-react";
import type { CryptoCoin } from "@/types/crypto";
import Card from "@/components/UI/Card";
import Button from "@/components/UI/Button";
import Input from "@/components/UI/Input";
import { useAppDispatch } from "@/store/hooks";
import { addHolding } from "@/store/slices/portfolioSlice";
import { generateId, formatPrice } from "@/utils/formatters";

interface AddHoldingFormProps {
  coins: CryptoCoin[];
  onClose: () => void;
}

const AddHoldingForm = memo(function AddHoldingForm({
  coins,
  onClose,
}: AddHoldingFormProps) {
  const dispatch = useAppDispatch();
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<CryptoCoin | null>(null);
  const [quantity, setQuantity] = useState("");
  const [purchasePrice, setPurchasePrice] = useState("");

  const filtered = coins.filter(
    (c) =>
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.symbol.toLowerCase().includes(search.toLowerCase())
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selected || !quantity || !purchasePrice) return;

    dispatch(
      addHolding({
        id: generateId(),
        coinId: selected.id,
        coinName: selected.name,
        coinSymbol: selected.symbol,
        coinImage: selected.image,
        quantity: parseFloat(quantity),
        purchasePrice: parseFloat(purchasePrice),
      })
    );
    onClose();
  };

  return (
    <Card>
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
          Add Holding
        </h3>
        <Button variant="ghost" size="sm" onClick={onClose}>
          <X className="h-4 w-4" />
        </Button>
      </div>

      {!selected ? (
        <div>
          <Input
            placeholder="Search coin..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            icon={<Search className="h-4 w-4" />}
            className="mb-3"
          />
          <div className="max-h-48 overflow-y-auto space-y-1">
            {filtered.slice(0, 10).map((coin) => (
              <button
                key={coin.id}
                onClick={() => setSelected(coin)}
                className="flex w-full items-center gap-2 rounded-lg p-2 text-left transition-colors hover:bg-gray-100 dark:hover:bg-gray-700"
              >
                <Image
                  src={coin.image}
                  alt={coin.name}
                  width={24}
                  height={24}
                  className="rounded-full"
                />
                <span className="text-sm text-gray-900 dark:text-gray-100">
                  {coin.name}
                </span>
                <span className="text-xs text-gray-500 dark:text-gray-400">
                  {coin.symbol.toUpperCase()}
                </span>
                <span className="ml-auto text-xs text-gray-500 dark:text-gray-400">
                  {formatPrice(coin.current_price)}
                </span>
              </button>
            ))}
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="flex items-center gap-3">
            <Image
              src={selected.image}
              alt={selected.name}
              width={32}
              height={32}
              className="rounded-full"
            />
            <div>
              <p className="font-medium text-gray-900 dark:text-gray-100">
                {selected.name}
              </p>
              <span className="text-xs text-gray-500 dark:text-gray-400">
                {selected.symbol.toUpperCase()} - Current: {formatPrice(selected.current_price)}
              </span>
            </div>
            <Button variant="ghost" size="sm" onClick={() => setSelected(null)}>
              Change
            </Button>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="mb-1 block text-xs text-gray-500 dark:text-gray-400">
                Quantity
              </label>
              <Input
                type="number"
                step="any"
                placeholder="0.00"
                value={quantity}
                onChange={(e) => setQuantity(e.target.value)}
              />
            </div>
            <div>
              <label className="mb-1 block text-xs text-gray-500 dark:text-gray-400">
                Purchase Price (USD)
              </label>
              <Input
                type="number"
                step="any"
                placeholder="0.00"
                value={purchasePrice}
                onChange={(e) => setPurchasePrice(e.target.value)}
              />
            </div>
          </div>

          <div className="flex justify-end gap-3">
            <Button variant="secondary" type="button" onClick={onClose}>
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={!quantity || !purchasePrice}
            >
              Add to Portfolio
            </Button>
          </div>
        </form>
      )}
    </Card>
  );
});

export default AddHoldingForm;
