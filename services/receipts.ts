// Receipt generation stub

export type ReceiptInput = {
  amount: number;
  items: string[];
  studentName: string;
};

export const Receipts = {
  async generate(input: ReceiptInput) {
    // In a real app, call backend to generate PDF and return URL
    await new Promise((r) => setTimeout(r, 600));
    return { receiptUrl: 'https://example.com/receipt.pdf', fileName: 'receipt.pdf', ...input } as const;
  },
};
