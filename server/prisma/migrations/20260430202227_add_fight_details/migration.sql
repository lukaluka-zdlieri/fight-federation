/*
  Warnings:

  - You are about to drop the column `result` on the `Fight` table. All the data in the column will be lost.
  - Added the required column `method` to the `Fight` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Fight" DROP COLUMN "result",
ADD COLUMN     "method" TEXT NOT NULL,
ADD COLUMN     "round" INTEGER,
ADD COLUMN     "winnerId" INTEGER;
