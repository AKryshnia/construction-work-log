-- CreateTable
CREATE TABLE `work_types` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `name` VARCHAR(191) NOT NULL,
    `defaultUnit` VARCHAR(191) NOT NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    UNIQUE INDEX `work_types_name_key`(`name`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `work_log_entries` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `workDate` DATE NOT NULL,
    `workTypeId` INTEGER NOT NULL,
    `volumeValue` DECIMAL(12, 2) NOT NULL,
    `volumeUnit` VARCHAR(191) NOT NULL,
    `performerName` VARCHAR(191) NOT NULL,
    `comment` TEXT NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    INDEX `work_log_entries_workTypeId_idx`(`workTypeId`),
    INDEX `work_log_entries_workDate_idx`(`workDate`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `work_log_entries` ADD CONSTRAINT `work_log_entries_workTypeId_fkey` FOREIGN KEY (`workTypeId`) REFERENCES `work_types`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;
