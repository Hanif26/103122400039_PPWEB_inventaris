-- CreateIndex
CREATE INDEX "products_categoryId_createdAt_idx" ON "products"("categoryId", "createdAt" DESC);

-- CreateIndex
CREATE INDEX "products_createdAt_idx" ON "products"("createdAt" DESC);
