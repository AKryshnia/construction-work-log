'use client';

import {
  DatePicker,
  Form,
  Input,
  InputNumber,
  Modal,
  Select,
} from 'antd';
import dayjs, { Dayjs } from 'dayjs';
import { useEffect } from 'react';
import { WorkLogEntry, WorkLogEntryPayload, WorkType } from '@/types';

const API_DATE_FORMAT = 'YYYY-MM-DD';

interface WorkLogFormValues {
  workDate: Dayjs;
  workTypeId: number;
  volumeValue: number;
  volumeUnit: string;
  performerName: string;
  comment?: string;
}

interface WorkLogFormModalProps {
  open: boolean;
  entry: WorkLogEntry | null;
  workTypes: WorkType[];
  workTypesLoading: boolean;
  submitting: boolean;
  onSubmit: (payload: WorkLogEntryPayload) => void;
  onCancel: () => void;
}

export function WorkLogFormModal({
  open,
  entry,
  workTypes,
  workTypesLoading,
  submitting,
  onSubmit,
  onCancel,
}: WorkLogFormModalProps) {
  const [form] = Form.useForm<WorkLogFormValues>();
  const isEdit = entry !== null;

  useEffect(() => {
    if (!open) return;
    if (entry) {
      form.setFieldsValue({
        workDate: dayjs(entry.workDate),
        workTypeId: entry.workTypeId,
        volumeValue: entry.volumeValue,
        volumeUnit: entry.volumeUnit,
        performerName: entry.performerName,
        comment: entry.comment ?? undefined,
      });
    } else {
      form.resetFields();
    }
  }, [open, entry, form]);

  const handleWorkTypeChange = (workTypeId: number) => {
    const selected = workTypes.find((type) => type.id === workTypeId);
    if (selected) {
      form.setFieldValue('volumeUnit', selected.defaultUnit);
    }
  };

  const handleOk = async () => {
    const values = await form.validateFields();
    onSubmit({
      workDate: values.workDate.format(API_DATE_FORMAT),
      workTypeId: values.workTypeId,
      volumeValue: values.volumeValue,
      volumeUnit: values.volumeUnit.trim(),
      performerName: values.performerName.trim(),
      comment: values.comment?.trim() ? values.comment.trim() : null,
    });
  };

  return (
    <Modal
      open={open}
      title={isEdit ? 'Редактировать запись' : 'Добавить запись'}
      okText={isEdit ? 'Сохранить' : 'Добавить'}
      cancelText="Отмена"
      confirmLoading={submitting}
      onOk={handleOk}
      onCancel={onCancel}
      destroyOnHidden
      maskClosable={false}
      style={{ maxWidth: 'calc(100vw - 32px)' }}
    >
      <Form<WorkLogFormValues>
        form={form}
        layout="vertical"
        requiredMark="optional"
        preserve={false}
        validateTrigger="onBlur"
      >
        <Form.Item
          name="workDate"
          label="Дата выполнения"
          rules={[{ required: true, message: 'Укажите дату выполнения' }]}
        >
          <DatePicker style={{ width: '100%' }} format="DD.MM.YYYY" />
        </Form.Item>

        <Form.Item
          name="workTypeId"
          label="Вид работ"
          rules={[{ required: true, message: 'Выберите вид работ' }]}
        >
          <Select
            style={{ width: '100%' }}
            aria-label="Вид работ"
            placeholder="Выберите вид работ"
            loading={workTypesLoading}
            onChange={handleWorkTypeChange}
            options={workTypes.map((type) => ({
              value: type.id,
              label: type.name,
            }))}
          />
        </Form.Item>

        <Form.Item
          name="volumeValue"
          label="Объем"
          rules={[
            { required: true, message: 'Укажите объем' },
            {
              validator: (_, value: number) =>
                typeof value === 'number' && value > 0
                  ? Promise.resolve()
                  : Promise.reject(new Error('Объем должен быть больше 0')),
            },
          ]}
        >
          <InputNumber style={{ width: '100%' }} min={0} step={0.01} />
        </Form.Item>

        <Form.Item
          name="volumeUnit"
          label="Единица измерения"
          rules={[{ required: true, message: 'Укажите единицу измерения' }]}
        >
          <Input placeholder="Например: м²" />
        </Form.Item>

        <Form.Item
          name="performerName"
          label="ФИО исполнителя"
          rules={[{ required: true, message: 'Укажите ФИО исполнителя' }]}
        >
          <Input placeholder="Иванов Иван Иванович" autoComplete="name" />
        </Form.Item>

        <Form.Item name="comment" label="Комментарий">
          <Input.TextArea rows={3} maxLength={2000} showCount />
        </Form.Item>
      </Form>
    </Modal>
  );
}
