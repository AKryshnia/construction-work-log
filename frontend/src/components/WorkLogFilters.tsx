'use client';

import {
  Button,
  Card,
  DatePicker,
  Flex,
  Grid,
  Select,
  Space,
  Typography,
} from 'antd';
import dayjs, { Dayjs } from 'dayjs';
import { SortDirection, WorkLogEntryFilters } from '@/types';

const API_DATE_FORMAT = 'YYYY-MM-DD';

interface WorkLogFiltersProps {
  filters: WorkLogEntryFilters;
  onChange: (filters: WorkLogEntryFilters) => void;
  onReset: () => void;
}

export function WorkLogFilters({
  filters,
  onChange,
  onReset,
}: WorkLogFiltersProps) {
  const screens = Grid.useBreakpoint();
  const isMobile = screens.md === false;

  const toDayjs = (value?: string): Dayjs | undefined =>
    value ? dayjs(value, API_DATE_FORMAT) : undefined;

  const hasActiveFilter = Boolean(filters.dateFrom || filters.dateTo);

  const controlStyle = { width: isMobile ? '100%' : undefined };

  return (
    <Card size="small">
      <Flex
        vertical={isMobile}
        wrap="wrap"
        align={isMobile ? 'stretch' : 'end'}
        gap="middle"
      >
        <FilterField label="Дата с">
          <DatePicker
            style={controlStyle}
            value={toDayjs(filters.dateFrom)}
            format="DD.MM.YYYY"
            placeholder="Выберите дату"
            onChange={(date) =>
              onChange({
                ...filters,
                dateFrom: date ? date.format(API_DATE_FORMAT) : undefined,
              })
            }
          />
        </FilterField>

        <FilterField label="Дата по">
          <DatePicker
            style={controlStyle}
            value={toDayjs(filters.dateTo)}
            format="DD.MM.YYYY"
            placeholder="Выберите дату"
            onChange={(date) =>
              onChange({
                ...filters,
                dateTo: date ? date.format(API_DATE_FORMAT) : undefined,
              })
            }
          />
        </FilterField>

        <FilterField label="Сортировка по дате">
          <Select<SortDirection>
            value={filters.sort ?? 'desc'}
            aria-label="Сортировка по дате"
            style={{ width: isMobile ? '100%' : 180 }}
            onChange={(sort) => onChange({ ...filters, sort })}
            options={[
              { value: 'desc', label: 'Сначала новые' },
              { value: 'asc', label: 'Сначала старые' },
            ]}
          />
        </FilterField>

        <Button block={isMobile} onClick={onReset} disabled={!hasActiveFilter}>
          Сбросить фильтр
        </Button>
      </Flex>
    </Card>
  );
}

function FilterField({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <Space direction="vertical" size={4} style={{ display: 'flex' }}>
      <Typography.Text type="secondary">{label}</Typography.Text>
      {children}
    </Space>
  );
}
