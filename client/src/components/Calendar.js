import React, { useMemo, useState, useEffect } from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { useTranslation } from "react-i18next";
import { useAppTheme } from "../theme/ThemeContext";

const formatLocalDate = (date) => {
  return (
    date.getFullYear() +
    "-" +
    String(date.getMonth() + 1).padStart(2, "0") +
    "-" +
    String(date.getDate()).padStart(2, "0")
  );
};

function Header({ monthDate, onPrev, onNext, onToday, locale, styles }) {
  const { t } = useTranslation();

  const monthName = monthDate.toLocaleString(locale, { month: "long" });
  const year = monthDate.getFullYear();

  return (
    <View style={styles.headerContainer}>
      <TouchableOpacity onPress={onPrev} style={styles.navBtn}>
        <Text style={styles.navText}>‹</Text>
      </TouchableOpacity>

      <View style={styles.titleBox}>
        <Text style={styles.title}>
          {monthName.charAt(0).toUpperCase() + monthName.slice(1)} {year}
        </Text>

        <TouchableOpacity onPress={onToday}>
          <Text style={styles.todayBtn}>{t("today")}</Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity onPress={onNext} style={styles.navBtn}>
        <Text style={styles.navText}>›</Text>
      </TouchableOpacity>
    </View>
  );
}

function Day({
  day,
  inMonth,
  isToday,
  isSelected,
  hasViolations,
  onPress,
  styles,
}) {
  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={!inMonth}
      style={[
        styles.day,
        isToday && styles.todayDay,
        isSelected && styles.selectedDay,
      ]}
    >
      <Text
        style={[
          styles.dayText,
          !inMonth && styles.otherMonthText,
          isSelected && styles.selectedDayText,
        ]}
      >
        {day}
      </Text>

      {hasViolations && inMonth && <View style={styles.dot} />}
    </TouchableOpacity>
  );
}

export default function Calendar({
  violationDates = [],
  onSelectDate,
  locale,
  selectedDate,
}) {
  const { theme, isDark } = useAppTheme();
  const styles = createStyles(theme, isDark);

  const today = new Date();

  const [baseDate, setBaseDate] = useState(
    new Date(today.getFullYear(), today.getMonth(), 1)
  );

  useEffect(() => {
    if (!selectedDate) return;
    const d = new Date(selectedDate);
    setBaseDate(new Date(d.getFullYear(), d.getMonth(), 1));
  }, [selectedDate]);

  const days = useMemo(() => {
    const year = baseDate.getFullYear();
    const month = baseDate.getMonth();
    const firstDay = new Date(year, month, 1);
    const startIndex = (firstDay.getDay() + 6) % 7;

    return Array.from({ length: 42 }, (_, i) => {
      const date = new Date(year, month, i - startIndex + 1);
      const dateStr = formatLocalDate(date);

      return {
        day: date.getDate(),
        inMonth: date.getMonth() === month,
        isToday: formatLocalDate(date) === formatLocalDate(today),
        isSelected: dateStr === selectedDate,
        dateStr,
        hasViolations: violationDates.includes(dateStr),
      };
    });
  }, [baseDate, violationDates, selectedDate]);

  return (
    <View style={styles.calendarBox}>
      <Header
        monthDate={baseDate}
        locale={locale}
        onPrev={() =>
          setBaseDate((d) => new Date(d.getFullYear(), d.getMonth() - 1, 1))
        }
        onNext={() =>
          setBaseDate((d) => new Date(d.getFullYear(), d.getMonth() + 1, 1))
        }
        onToday={() => onSelectDate(formatLocalDate(today))}
        styles={styles}
      />

      <View style={styles.grid}>
        {days.map((d, i) => (
          <Day
            key={i}
            {...d}
            onPress={() => onSelectDate(d.dateStr)}
            styles={styles}
          />
        ))}
      </View>
    </View>
  );
}

const createStyles = (theme, isDark) =>
  StyleSheet.create({
    calendarBox: {
      backgroundColor: theme.colors.card,
      padding: 16,
      borderRadius: 16,
      margin: 16,
      elevation: 3,
    },

    headerContainer: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: 14,
    },

    navBtn: {
      padding: 8,
    },

    navText: {
      fontSize: 26,
      color: theme.colors.text,
    },

    titleBox: {
      alignItems: "center",
    },

    title: {
      fontSize: 18,
      fontWeight: "600",
      color: theme.colors.text,
    },

    todayBtn: {
      fontSize: 12,
      color: theme.colors.primary,
      marginTop: 2,
    },

    grid: {
      flexDirection: "row",
      flexWrap: "wrap",
    },

    day: {
      width: "14.28%",
      height: 48,
      justifyContent: "center",
      alignItems: "center",
    },

    dayText: {
      fontSize: 15,
      color: theme.colors.text,
    },

    otherMonthText: {
      color: isDark ? "#555" : "#AAA",
    },

    todayDay: {
      backgroundColor: isDark ? "#2A2A2A" : "#E6F0FF",
      borderRadius: 24,
    },

    selectedDay: {
      backgroundColor: theme.colors.primary,
      borderRadius: 24,
    },

    selectedDayText: {
      color: "#FFFFFF",
      fontWeight: "bold",
    },

    dot: {
      width: 6,
      height: 6,
      borderRadius: 3,
      backgroundColor: theme.colors.notification,
      marginTop: 4,
    },
  });

