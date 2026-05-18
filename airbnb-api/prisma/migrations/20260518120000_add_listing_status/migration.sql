-- CreateEnum
CREATE TYPE "ListingStatus" AS ENUM ('PENDING', 'APPROVED', 'REJECTED');

-- AlterTable
ALTER TABLE "Listing" ADD COLUMN "status" "ListingStatus" NOT NULL DEFAULT 'PENDING';

-- Existing listings become public
UPDATE "Listing" SET "status" = 'APPROVED';

-- CreateIndex
CREATE INDEX "Listing_status_idx" ON "Listing"("status");
