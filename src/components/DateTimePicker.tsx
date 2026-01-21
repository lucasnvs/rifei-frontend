import { useState } from 'react';
import { ChevronLeft, ChevronRight, Calendar as CalendarIcon, Clock } from 'lucide-react';

interface DateTimePickerProps {
    selectedDate: string;
    selectedTime: string;
    onDateChange: (date: string) => void;
    onTimeChange: (time: string) => void;
}

export default function DateTimePicker({ selectedDate, selectedTime, onDateChange, onTimeChange }: DateTimePickerProps) {
    const [currentMonth, setCurrentMonth] = useState(new Date());
    const [showCalendar, setShowCalendar] = useState(false);

    const monthNames = ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho', 'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'];
    const monthNamesShort = ['JAN', 'FEV', 'MAR', 'ABR', 'MAI', 'JUN', 'JUL', 'AGO', 'SET', 'OUT', 'NOV', 'DEZ'];
    const dayNames = ['D', 'S', 'T', 'Q', 'Q', 'S', 'S'];
    const weekDayNames = ['DOM', 'SEG', 'TER', 'QUA', 'QUI', 'SEX', 'SAB'];

    const getDaysInMonth = (date: Date) => {
        const year = date.getFullYear();
        const month = date.getMonth();
        const firstDay = new Date(year, month, 1);
        const lastDay = new Date(year, month + 1, 0);
        const daysInMonth = lastDay.getDate();
        const startingDayOfWeek = firstDay.getDay();

        const days: (number | null)[] = [];
        
        // Adiciona espaços vazios antes do primeiro dia
        for (let i = 0; i < startingDayOfWeek; i++) {
            days.push(null);
        }
        
        // Adiciona todos os dias do mês
        for (let day = 1; day <= daysInMonth; day++) {
            days.push(day);
        }
        
        return days;
    };

    const handleDateSelect = (day: number) => {
        const year = currentMonth.getFullYear();
        const month = currentMonth.getMonth();
        const date = new Date(year, month, day);
        
        const formattedDate = date.toISOString().split('T')[0];
        onDateChange(formattedDate);
        setShowCalendar(false);
    };

    const previousMonth = () => {
        setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1));
    };

    const nextMonth = () => {
        setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1));
    };

    const formatDisplayDate = (dateString: string) => {
        if (!dateString) return 'Selecione uma data';
        const date = new Date(dateString + 'T00:00:00');
        const dayOfWeek = weekDayNames[date.getDay()];
        const month = monthNamesShort[date.getMonth()];
        const day = date.getDate();
        const year = date.getFullYear();
        return `${dayOfWeek}. ${month}. ${day} ${year}`;
    };

    const days = getDaysInMonth(currentMonth);
    const selectedDay = selectedDate ? new Date(selectedDate + 'T00:00:00').getDate() : null;
    const selectedMonth = selectedDate ? new Date(selectedDate + 'T00:00:00').getMonth() : null;
    const selectedYear = selectedDate ? new Date(selectedDate + 'T00:00:00').getFullYear() : null;
    const isCurrentMonth = currentMonth.getMonth() === selectedMonth && currentMonth.getFullYear() === selectedYear;

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {/* Seletor de Data */}
            <div>
                <label className="block text-xs font-medium text-gray-700 mb-1.5">
                    Data de sorteio
                </label>
                <div className="relative">
                    <button
                        type="button"
                        onClick={() => setShowCalendar(!showCalendar)}
                        className="w-full flex items-center gap-2 px-3 py-2.5 bg-white border-2 border-gray-300 rounded-lg text-left hover:border-blue-400 transition-all text-sm"
                    >
                        <CalendarIcon size={16} className="text-gray-400" />
                        <span className="flex-1 text-gray-700 text-sm">{formatDisplayDate(selectedDate)}</span>
                    </button>

                    {/* Calendário Dropdown */}
                    {showCalendar && (
                        <div className="absolute top-full left-0 right-0 mt-2 bg-white border-2 border-gray-200 rounded-lg shadow-lg z-50 animate-fadeIn max-w-xs">
                            {/* Header do Calendário */}
                            <div className="flex items-center justify-between px-3 py-2 border-b border-gray-200">
                                <button
                                    type="button"
                                    onClick={previousMonth}
                                    className="p-1 hover:bg-gray-100 rounded transition-colors"
                                >
                                    <ChevronLeft size={16} className="text-gray-600" />
                                </button>
                                <h3 className="text-xs font-semibold text-gray-900 lowercase">
                                    {monthNames[currentMonth.getMonth()]} {currentMonth.getFullYear()}
                                </h3>
                                <button
                                    type="button"
                                    onClick={nextMonth}
                                    className="p-1 hover:bg-gray-100 rounded transition-colors"
                                >
                                    <ChevronRight size={16} className="text-gray-600" />
                                </button>
                            </div>

                            {/* Grid do Calendário */}
                            <div className="p-2">
                                {/* Cabeçalho dos dias da semana */}
                                <div className="grid grid-cols-7 gap-0.5 mb-1">
                                    {dayNames.map((day, i) => (
                                        <div key={i} className="text-center text-[10px] font-semibold text-gray-500 py-1">
                                            {day}
                                        </div>
                                    ))}
                                </div>

                                {/* Dias do mês */}
                                <div className="grid grid-cols-7 gap-0.5">
                                    {days.map((day, index) => {
                                        if (day === null) {
                                            return <div key={index} className="aspect-square" />;
                                        }

                                        const isSelected = isCurrentMonth && day === selectedDay;
                                        const isToday = 
                                            new Date().getDate() === day &&
                                            new Date().getMonth() === currentMonth.getMonth() &&
                                            new Date().getFullYear() === currentMonth.getFullYear();

                                        return (
                                            <button
                                                key={index}
                                                type="button"
                                                onClick={() => handleDateSelect(day)}
                                                className={`
                                                    aspect-square rounded text-xs font-medium transition-all
                                                    ${isSelected
                                                        ? 'bg-green-500 text-white shadow-sm'
                                                        : isToday
                                                        ? 'bg-blue-100 text-blue-900 font-bold'
                                                        : 'text-gray-700 hover:bg-gray-100'
                                                    }
                                                `}
                                            >
                                                {day}
                                            </button>
                                        );
                                    })}
                                </div>

                                {/* Data Selecionada */}
                                <div className="mt-2 pt-2 border-t border-gray-200">
                                    <div className="flex items-center gap-1.5 text-xs text-gray-400">
                                        <CalendarIcon size={12} />
                                        <span className="uppercase">{formatDisplayDate(selectedDate)}</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>

            {/* Seletor de Hora */}
            <div>
                <label className="block text-xs font-medium text-gray-700 mb-1.5">
                    Horário
                </label>
                <div className="flex items-center gap-2 px-3 py-2.5 bg-white border-2 border-gray-300 rounded-lg hover:border-blue-400 transition-all">
                    <Clock size={16} className="text-gray-400" />
                    <input
                        type="time"
                        value={selectedTime}
                        onChange={(e) => onTimeChange(e.target.value)}
                        className="flex-1 text-gray-700 bg-transparent outline-none text-sm"
                    />
                </div>
            </div>
        </div>
    );
}
