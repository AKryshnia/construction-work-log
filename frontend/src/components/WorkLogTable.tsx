'use client';

import { Button, Empty, Popconfirm, Space, Table, Typography } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import { formatWorkDate } from '@/lib/format';
import { WorkLogEntry } from '@/types';

interface WorkLogTableProps {
  entries: WorkLogEntry[];
  loading: boolean;
  deletingId: number | null;
  onEdit: (entry: WorkLogEntry) => void;
  onDelete: (entry: WorkLogEntry) => void;
}

export function WorkLogTable({
  entries,
  loading,
  deletingId,
  onEdit,
  onDelete,
}: WorkLogTableProps) {
  const columns: ColumnsType<WorkLogEntry> = [
    {
      title: 'Дата',
      dataIndex: 'workDate',
      key: 'workDate',
      width: 120,
      render: (value: string) => formatWorkDate(value),
    },
    {
      title: 'Вид работ',
      key: 'workType',
      render: (_, entry) => entry.workType.name,
    },
    {
      title: 'Объем',
      dataIndex: 'volumeValue',
      key: 'volumeValue',
      width: 110,
      align: 'right',
    },
    {
      title: 'Ед. изм.',
      dataIndex: 'volumeUnit',
      key: 'volumeUnit',
      width: 90,
    },
    {
      title: 'Исполнитель',
      dataIndex: 'performerName',
      key: 'performerName',
    },
    {
      title: 'Комментарий',
      dataIndex: 'comment',
      key: 'comment',
      render: (value: string | null) =>
        value ? (
          value
        ) : (
          <Typography.Text type="secondary">—</Typography.Text>
        ),
    },
    {
      title: 'Действия',
      key: 'actions',
      width: 180,
      render: (_, entry) => {
        const label = `запись от ${formatWorkDate(entry.workDate)} (${entry.workType.name})`;
        return (
          <Space>
            <Button
              size="small"
              aria-label={`Редактировать ${label}`}
              onClick={() => onEdit(entry)}
            >
              Редактировать
            </Button>
            <Popconfirm
              title="Удалить запись?"
              description="Действие нельзя отменить."
              okText="Удалить"
              cancelText="Отмена"
              okButtonProps={{ danger: true }}
              onConfirm={() => onDelete(entry)}
            >
              <Button
                size="small"
                danger
                aria-label={`Удалить ${label}`}
                loading={deletingId === entry.id}
              >
                Удалить
              </Button>
            </Popconfirm>
          </Space>
        );
      },
    },
  ];

  return (
    <Table<WorkLogEntry>
      rowKey="id"
      columns={columns}
      dataSource={entries}
      loading={loading}
      pagination={{ pageSize: 10, hideOnSinglePage: true }}
      locale={{
        emptyText: (
          <Empty
            image={Empty.PRESENTED_IMAGE_SIMPLE}
            description="Записей пока нет"
          />
        ),
      }}
    />
  );
}
