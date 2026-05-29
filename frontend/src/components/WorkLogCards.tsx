'use client';

import {
  Button,
  Card,
  Empty,
  Flex,
  Popconfirm,
  Space,
  Spin,
  Typography,
} from 'antd';
import { formatWorkDate } from '@/lib/format';
import { WorkLogEntry } from '@/types';

interface WorkLogCardsProps {
  entries: WorkLogEntry[];
  loading: boolean;
  deletingId: number | null;
  onEdit: (entry: WorkLogEntry) => void;
  onDelete: (entry: WorkLogEntry) => void;
}

export function WorkLogCards({
  entries,
  loading,
  deletingId,
  onEdit,
  onDelete,
}: WorkLogCardsProps) {
  if (loading) {
    return (
      <Flex justify="center" style={{ padding: 32 }}>
        <Spin />
      </Flex>
    );
  }

  if (entries.length === 0) {
    return (
      <Card size="small">
        <Empty
          image={Empty.PRESENTED_IMAGE_SIMPLE}
          description="Записей пока нет"
        />
      </Card>
    );
  }

  return (
    <Flex vertical gap={12}>
      {entries.map((entry) => {
        const label = `запись от ${formatWorkDate(entry.workDate)} (${entry.workType.name})`;
        return (
          <Card key={entry.id} size="small">
            <Flex vertical gap={8}>
              <Flex justify="space-between" align="baseline" gap="small">
                <Typography.Text strong>{entry.workType.name}</Typography.Text>
                <Typography.Text type="secondary">
                  {formatWorkDate(entry.workDate)}
                </Typography.Text>
              </Flex>

              <Row label="Объем">
                {entry.volumeValue} {entry.volumeUnit}
              </Row>
              <Row label="Исполнитель">{entry.performerName}</Row>
              {entry.comment ? (
                <Row label="Комментарий">{entry.comment}</Row>
              ) : null}

              <Flex gap="small" style={{ marginTop: 4 }}>
                <Button
                  block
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
                    block
                    danger
                    aria-label={`Удалить ${label}`}
                    loading={deletingId === entry.id}
                  >
                    Удалить
                  </Button>
                </Popconfirm>
              </Flex>
            </Flex>
          </Card>
        );
      })}
    </Flex>
  );
}

function Row({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <Space size={6} wrap>
      <Typography.Text type="secondary">{label}:</Typography.Text>
      <Typography.Text>{children}</Typography.Text>
    </Space>
  );
}
