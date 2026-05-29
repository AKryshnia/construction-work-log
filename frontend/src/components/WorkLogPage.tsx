'use client';

import { PlusOutlined } from '@ant-design/icons';
import { Alert, App, Button, Card, Flex, Grid, Layout, Typography } from 'antd';
import { useState } from 'react';
import {
  useCreateWorkLogEntry,
  useDeleteWorkLogEntry,
  useUpdateWorkLogEntry,
  useWorkLogEntries,
} from '@/hooks/useWorkLogEntries';
import { useWorkTypes } from '@/hooks/useWorkTypes';
import { WorkLogEntry, WorkLogEntryFilters, WorkLogEntryPayload } from '@/types';
import { WorkLogCards } from './WorkLogCards';
import { WorkLogFilters } from './WorkLogFilters';
import { WorkLogFormModal } from './WorkLogFormModal';
import { WorkLogTable } from './WorkLogTable';

const { Header, Content } = Layout;

const DEFAULT_FILTERS: WorkLogEntryFilters = { sort: 'desc' };

export function WorkLogPage() {
  const { message } = App.useApp();
  const screens = Grid.useBreakpoint();
  // Ниже брейкпоинта Ant `md` (768px) таблица заменяется списком карточек.
  // `=== false` (а не `!screens.md`) оставляет таблицу на первом рендере, пока
  // брейкпоинт ещё не измерен, — чтобы не было мигания вёрстки.
  const isMobile = screens.md === false;

  const [filters, setFilters] = useState<WorkLogEntryFilters>(DEFAULT_FILTERS);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingEntry, setEditingEntry] = useState<WorkLogEntry | null>(null);

  const entriesQuery = useWorkLogEntries(filters);
  const workTypesQuery = useWorkTypes();

  const createMutation = useCreateWorkLogEntry();
  const updateMutation = useUpdateWorkLogEntry();
  const deleteMutation = useDeleteWorkLogEntry();

  const openCreate = () => {
    setEditingEntry(null);
    setModalOpen(true);
  };

  const openEdit = (entry: WorkLogEntry) => {
    setEditingEntry(entry);
    setModalOpen(true);
  };

  const closeModal = () => setModalOpen(false);

  const handleSubmit = (payload: WorkLogEntryPayload) => {
    if (editingEntry) {
      updateMutation.mutate(
        { id: editingEntry.id, payload },
        {
          onSuccess: () => {
            message.success('Запись обновлена');
            closeModal();
          },
          onError: (error: Error) => message.error(error.message),
        },
      );
    } else {
      createMutation.mutate(payload, {
        onSuccess: () => {
          message.success('Запись добавлена');
          closeModal();
        },
        onError: (error: Error) => message.error(error.message),
      });
    }
  };

  const handleDelete = (entry: WorkLogEntry) => {
    deleteMutation.mutate(entry.id, {
      onSuccess: () => message.success('Запись удалена'),
      onError: (error: Error) => message.error(error.message),
    });
  };

  const listProps = {
    entries: entriesQuery.data ?? [],
    loading: entriesQuery.isLoading,
    deletingId: deleteMutation.isPending
      ? (deleteMutation.variables ?? null)
      : null,
    onEdit: openEdit,
    onDelete: handleDelete,
  };

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Header
        style={{
          background: '#fff',
          paddingInline: isMobile ? 16 : 24,
          borderBottom: '1px solid #f0f0f0',
        }}
      >
        <Typography.Title
          level={1}
          style={{
            margin: 0,
            lineHeight: '64px',
            fontSize: 24,
            textAlign: 'center',
          }}
        >
          Журнал работ
        </Typography.Title>
      </Header>

      <Content style={{ padding: isMobile ? 16 : 24 }}>
        <Flex
          vertical
          gap={16}
          style={{ maxWidth: 1080, width: '100%', margin: '0 auto' }}
        >
          <Flex
            vertical={isMobile}
            justify="space-between"
            align={isMobile ? 'stretch' : 'center'}
            wrap
            gap="small"
          >
            <Typography.Text type="secondary">
              Учет выполненных работ на строительном объекте
            </Typography.Text>
            <Button
              type="primary"
              icon={<PlusOutlined />}
              block={isMobile}
              onClick={openCreate}
            >
              Добавить запись
            </Button>
          </Flex>

          <WorkLogFilters
            filters={filters}
            onChange={setFilters}
            onReset={() => setFilters(DEFAULT_FILTERS)}
          />

          {entriesQuery.isError ? (
            <Alert
              type="error"
              showIcon
              message="Не удалось загрузить журнал работ"
              description={(entriesQuery.error as Error).message}
              action={
                <Button size="small" onClick={() => entriesQuery.refetch()}>
                  Повторить
                </Button>
              }
            />
          ) : isMobile ? (
            <WorkLogCards {...listProps} />
          ) : (
            <Card
              size="small"
              style={{ overflow: 'hidden' }}
              styles={{ body: { padding: 0 } }}
            >
              <WorkLogTable {...listProps} />
            </Card>
          )}
        </Flex>

        <WorkLogFormModal
          open={modalOpen}
          entry={editingEntry}
          workTypes={workTypesQuery.data ?? []}
          workTypesLoading={workTypesQuery.isLoading}
          submitting={createMutation.isPending || updateMutation.isPending}
          onSubmit={handleSubmit}
          onCancel={closeModal}
        />
      </Content>
    </Layout>
  );
}
