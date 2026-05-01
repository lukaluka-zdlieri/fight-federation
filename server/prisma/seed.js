const { PrismaClient } = require('@prisma/client')
const { PrismaPg } = require('@prisma/adapter-pg')

require('dotenv').config()

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL })
const prisma = new PrismaClient({ adapter })

async function main() {
  await prisma.fighter.createMany({
    data: [
      {
        name: "Islam Makhachev",
        weight: 70.3,
        height: 171,
        reach: 178,
        country: "Russia",
      },
      {
        name: "Alexander Volkanovski",
        weight: 65.8,
        height: 168,
        reach: 182,
        country: "Australia",
      },
      {
        name: "Jon Jones",
        weight: 93.0,
        height: 193,
        reach: 215,
        country: "USA",
      },
    ],
  })
  console.log("მებრძოლები დაემატა! ✅")
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect())