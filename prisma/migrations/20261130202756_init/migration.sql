-- CreateTable
CREATE TABLE "User" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "email" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "User_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ChocolatePreference" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "likesChocolate" TEXT NOT NULL,
    "likesNoChocolate" TEXT NOT NULL,
    "notes" TEXT,

    CONSTRAINT "ChocolatePreference_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "SecretFriend" (
    "id" TEXT NOT NULL,
    "giverId" TEXT NOT NULL,
    "receiverId" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "SecretFriend_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "User_email_key" ON "User"("email");

-- CreateIndex
CREATE UNIQUE INDEX "ChocolatePreference_userId_key" ON "ChocolatePreference"("userId");

-- CreateIndex
CREATE UNIQUE INDEX "SecretFriend_giverId_key" ON "SecretFriend"("giverId");

-- CreateIndex
CREATE UNIQUE INDEX "SecretFriend_receiverId_key" ON "SecretFriend"("receiverId");

-- CreateIndex
CREATE UNIQUE INDEX "SecretFriend_giverId_receiverId_key" ON "SecretFriend"("giverId", "receiverId");

-- AddForeignKey
ALTER TABLE "ChocolatePreference" ADD CONSTRAINT "ChocolatePreference_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "SecretFriend" ADD CONSTRAINT "SecretFriend_giverId_fkey" FOREIGN KEY ("giverId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "SecretFriend" ADD CONSTRAINT "SecretFriend_receiverId_fkey" FOREIGN KEY ("receiverId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
