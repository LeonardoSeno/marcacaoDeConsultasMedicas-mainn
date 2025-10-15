import React from 'react';
import { Calendar } from 'react-native-calendars';
import { theme } from '../../../styles/theme';

interface Props {
  selectedDate: string;
  onSelectDate: (date: string) => void;
}

export function DateInput({ selectedDate, onSelectDate }: Props) {
  return (
    <Calendar
      onDayPress={(day) => onSelectDate(day.dateString)}
      markedDates={{
        [selectedDate]: { selected: true, selectedColor: theme.colors.primary },
      }}
      theme={{
        selectedDayBackgroundColor: theme.colors.primary,
        todayTextColor: theme.colors.secondary,
        arrowColor: theme.colors.primary,
      }}
    />
  );
}

