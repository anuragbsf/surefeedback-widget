<template>
  <DialogTemplate v-on="$listeners" class="items-center">
    <div class="ph-text-xl ph-font-semibold ph-mb-4 ph-text-center">
      {{ __('Set Project Deadline', 'project-huddle') }}
    </div>

    <div class="ph-mb-4 ph-text-center">
      <p v-if="localDeadline" class="ph-text-sm ph-mb-2 ph-text-gray-500">
        Selected: <span class="ph-font-medium ph-text-gray-700">{{ formattedSelectedDate }}</span>
      </p>
    </div>

    <!-- Calendar component -->
    <div class="ph-flex ph-justify-center ph-mb-3">
      <div class="ph-border ph-border-gray-200 ph-rounded-lg ph-shadow-sm ph-calendar-container">
        <!-- Calendar header -->
        <div class="ph-flex ph-justify-between ph-items-center ph-bg-white ph-p-3 ph-border-b ph-border-gray-200">
          <div class="ph-flex ph-items-center ph-space-x-1">
            <button @click="prevYear" class="ph-p-1 ph-rounded ph-text-gray-400 hover:ph-text-gray-700 focus:ph-outline-none">
              <span class="ph-sr-only">Previous year</span>
              <span aria-hidden="true" class="ph-text-lg">«</span>
            </button>
            <button @click="prevMonth" class="ph-p-1 ph-rounded ph-text-gray-400 hover:ph-text-gray-700 focus:ph-outline-none">
              <span class="ph-sr-only">Previous month</span>
              <span aria-hidden="true" class="ph-text-lg">‹</span>
            </button>
          </div>
          <div class="ph-font-medium ph-text-gray-700 ph-text-base">
            {{ currentMonthName }} {{ currentYear }}
          </div>
          <div class="ph-flex ph-items-center ph-space-x-1">
            <button @click="nextMonth" class="ph-p-1 ph-rounded ph-text-gray-400 hover:ph-text-gray-700 focus:ph-outline-none">
              <span class="ph-sr-only">Next month</span>
              <span aria-hidden="true" class="ph-text-lg">›</span>
            </button>
            <button @click="nextYear" class="ph-p-1 ph-rounded ph-text-gray-400 hover:ph-text-gray-700 focus:ph-outline-none">
              <span class="ph-sr-only">Next year</span>
              <span aria-hidden="true" class="ph-text-lg">»</span>
            </button>
          </div>
        </div>

        <!-- Calendar weekdays -->
        <div class="ph-grid ph-grid-cols-7 ph-text-center ph-bg-white ph-border-b ph-border-gray-200 ph-py-2">
          <div v-for="day in weekdays" :key="day" class="ph-text-sm ph-font-medium ph-text-gray-500">
            {{ day }}
          </div>
        </div>

        <!-- Calendar days -->
        <div class="ph-grid ph-grid-cols-7 ph-gap-0 ph-text-center ph-bg-white ph-rounded-b-lg ph-py-1">
          <div 
            v-for="(day, index) in calendarDays" 
            :key="index" 
            @click="selectDay(day)"
            :class="[
              'ph-calendar-day ph-flex ph-items-center ph-justify-center ph-cursor-pointer ph-transition-colors',
              day.isCurrentMonth ? 'ph-text-gray-700' : 'ph-text-gray-300',
              day.isPast && day.isCurrentMonth ? 'ph-text-red-400' : '',
              day.isToday ? 'ph-font-bold ph-text-primary' : '',
              isSelectedDate(day) ? 'ph-selected-date' : '',
            ]"
          >
            {{ day.date }}
          </div>
        </div>
      </div>
    </div>
  
    <!-- Past date warning -->
    <div v-if="isPastDate" class="ph-flex ph-justify-center ph-mb-4">
      <p class="ph-text-red-500 ph-text-sm ph-flex ph-items-center">
        <svg viewBox="0 0 24 24" class="ph-h-4 ph-w-4 ph-mr-1" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M12 9v3.75m0 6.75h.01M12 3a9 9 0 110 18 9 9 0 010-18z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
        {{ __('Warning: You are selecting a date in the past', 'project-huddle') }}
      </p>
    </div>

    <!-- Dialog buttons -->
    <div class="ph-flex ph-justify-end ph-space-x-3 ph-mt-4 ph-pt-3 ph-border-t ph-border-gray-200">
      <button 
        type="button" 
        @click="$emit('close')"
        class="ph-text-gray-500 ph-font-medium ph-uppercase ph-transition-colors ph-rounded ph-px-6 ph-py-2"
      >
        {{ __('Cancel', 'project-huddle') }}
      </button>
      <button 
        type="button" 
        class="ph-bg-primary ph-text-white ph-font-medium ph-uppercase ph-px-6 ph-py-2 ph-rounded-md ph-transition-colors" 
        @click="save" 
        :disabled="loading || !localDeadline"
      >
        <svg v-if="loading" class="ph-animate-spin ph-h-4 ph-w-4 ph-mr-2 ph-inline" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
          <circle class="ph-opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
          <path class="ph-opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
        <span>{{ __('Set Deadline', 'project-huddle') }}</span>
      </button>
    </div>
  </DialogTemplate>
</template>

<script>
import DialogTemplate from './DialogTemplate';
import Button from '@app/components/ui/shared/Button';
import http from '@app/store/ajax/ph-fetch-jwt';

export default {
  components: {
    DialogTemplate,
    'ph-button': Button
  },
  data() {
    return {
      localDeadline: '',
      loading: false,
      selectedDate: '',
      selectedTime: '',
      currentDate: new Date(),
      currentMonth: new Date().getMonth(),
      currentYear: new Date().getFullYear(),
      weekdays: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
    };
  },
  computed: {
    model() {
      return this.$store.state.ui.dialog.model || {};
    },
    
    isPastDate() {
      if (!this.localDeadline) return false;
      const deadlineDate = new Date(this.localDeadline);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      return deadlineDate < today;
    },
    
    formattedSelectedDate() {
      if (!this.localDeadline) return '';
      const options = { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      };
      return new Date(this.localDeadline).toLocaleDateString(undefined, options);
    },
    
    currentMonthName() {
      return new Date(this.currentYear, this.currentMonth, 1).toLocaleString('default', { month: 'long' });
    },
    
    calendarDays() {
      const days = [];
      
      // Get first day of month
      const firstDayOfMonth = new Date(this.currentYear, this.currentMonth, 1).getDay();
      
      // Get last day of previous month
      const lastDayOfPrevMonth = new Date(this.currentYear, this.currentMonth, 0).getDate();
      
      // Add days from previous month
      for (let i = firstDayOfMonth - 1; i >= 0; i--) {
        const date = lastDayOfPrevMonth - i;
        const dayObj = {
          date,
          isCurrentMonth: false,
          isPast: this.isPastDayDate(this.currentYear, this.currentMonth - 1, date),
          isToday: this.isTodayDate(this.currentYear, this.currentMonth - 1, date),
          fullDate: new Date(this.currentYear, this.currentMonth - 1, date)
        };
        days.push(dayObj);
      }
      
      // Get last day of current month
      const lastDayOfMonth = new Date(this.currentYear, this.currentMonth + 1, 0).getDate();
      
      // Add days of current month
      for (let date = 1; date <= lastDayOfMonth; date++) {
        const dayObj = {
          date,
          isCurrentMonth: true,
          isPast: this.isPastDayDate(this.currentYear, this.currentMonth, date),
          isToday: this.isTodayDate(this.currentYear, this.currentMonth, date),
          fullDate: new Date(this.currentYear, this.currentMonth, date)
        };
        days.push(dayObj);
      }
      
      // Add days from next month to fill remaining cells
      const remainingCells = 42 - days.length; // 6 rows of 7 days
      for (let date = 1; date <= remainingCells; date++) {
        const dayObj = {
          date,
          isCurrentMonth: false,
          isPast: this.isPastDayDate(this.currentYear, this.currentMonth + 1, date),
          isToday: this.isTodayDate(this.currentYear, this.currentMonth + 1, date),
          fullDate: new Date(this.currentYear, this.currentMonth + 1, date)
        };
        days.push(dayObj);
      }
      
      return days;
    }
  },
  
  mounted() {
    // Initialize with existing deadline if available
    if (this.model?.deadline) {
      this.localDeadline = this.model.deadline;
      const date = new Date(this.model.deadline);
      this.selectedDate = this.formatDateForInput(date);
      this.selectedTime = this.formatTimeForInput(date);
      this.currentMonth = date.getMonth();
      this.currentYear = date.getFullYear();
    } else {
      // Initialize with current date and time + 1 day (default deadline)
      const now = new Date();
      now.setDate(now.getDate() + 1); // Set default deadline to tomorrow
      this.selectedDate = this.formatDateForInput(now);
      this.selectedTime = this.formatTimeForInput(now);
      this.updateLocalDeadline();
    }
  },
  
  watch: {
    selectedDate() {
      this.updateLocalDeadline();
    },
    selectedTime() {
      this.updateLocalDeadline();
    }
  },
  
  methods: {
    formatDateForInput(date) {
      return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
    },
    
    formatTimeForInput(date) {
      return `${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}`;
    },
    
    updateLocalDeadline() {
      if (this.selectedDate && this.selectedTime) {
        this.localDeadline = `${this.selectedDate}T${this.selectedTime}`;
      }
    },
    
    isPastDayDate(year, month, day) {
      const date = new Date(year, month, day);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      return date < today;
    },
    
    isTodayDate(year, month, day) {
      const date = new Date(year, month, day);
      const today = new Date();
      return date.getFullYear() === today.getFullYear() && 
             date.getMonth() === today.getMonth() && 
             date.getDate() === today.getDate();
    },
    
    isSelectedDate(day) {
      if (!this.selectedDate) return false;
      
      const selectedDate = new Date(this.selectedDate);
      return day.fullDate.getFullYear() === selectedDate.getFullYear() && 
             day.fullDate.getMonth() === selectedDate.getMonth() && 
             day.fullDate.getDate() === selectedDate.getDate();
    },
    
    selectDay(day) {
      const date = day.fullDate;
      this.selectedDate = this.formatDateForInput(date);
      
      // Set default time if not already set
      if (!this.selectedTime) {
        this.selectedTime = this.formatTimeForInput(new Date());
      }
      
      this.updateLocalDeadline();
    },
    
    prevMonth() {
      if (this.currentMonth === 0) {
        this.currentMonth = 11;
        this.currentYear--;
      } else {
        this.currentMonth--;
      }
    },
    
    nextMonth() {
      if (this.currentMonth === 11) {
        this.currentMonth = 0;
        this.currentYear++;
      } else {
        this.currentMonth++;
      }
    },
    
    prevYear() {
      this.currentYear--;
    },
    
    nextYear() {
      this.currentYear++;
    },
    
    async save() {
      this.loading = true;
      try {
        await http.patch('/deadline/' + this.model.id, { data: { deadline: this.localDeadline } });
        this.$notification({
          text: this.__('Deadline saved successfully', 'project-huddle'),
          type: 'success',
          duration: 3000
        });
        if (this.model.$update) {
          this.model.$update({ deadline: this.localDeadline });
        }
        this.$emit('success');
      } catch (e) {
        this.$notification({
          text: this.__('Error saving deadline', 'project-huddle'),
          type: 'error',
          duration: 3000
        });
        console.error('Error saving deadline:', e);
      }
      this.loading = false;
      this.$emit('close');
    }
  }
};
</script>

<style>
/* Additional styles */
.ph-material-icons-outlined {
  font-family: 'Material Icons Outlined';
  font-weight: normal;
  font-style: normal;
  font-size: 20px;
  line-height: 1;
  letter-spacing: normal;
  text-transform: none;
  display: inline-block;
  white-space: nowrap;
  word-wrap: normal;
  direction: ltr;
  -webkit-font-feature-settings: 'liga';
  -webkit-font-smoothing: antialiased;
}

/* Make dialog more compact */
:deep(.ph-popup.ph-bg-white.ph-relative.ph-m-auto.ph-max-w-full.ph-p-16.ph-shadow.ph-rounded) {
  padding: 1.5rem !important;
  max-width: 400px !important;
}

/* Calendar day consistent sizing */
.ph-calendar-day {
  width: 30px;
  height: 30px;
  min-height: 30px;
  min-width: 30px;
  font-size: 0.875rem;
  margin: 1px;
  border-radius: 4px;
}

/* Selected date styling */
.ph-selected-date {
  background-color: #4f46e5 !important;
  color: white !important;
  border-radius: 4px;
}

/* Current date (today) styling */
.ph-font-bold.ph-text-primary {
  color: #4f46e5;
}

/* Calendar container matching the image */
.ph-calendar-container {
  width: 100%;
  max-width: 350px;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  overflow: hidden;
}

/* Color definitions */
.ph-bg-primary {
  background-color: #4f46e5;
}

.ph-text-primary {
  color: #4f46e5;
}

/* Past date styling */
.ph-text-red-400 {
  color: #f87171 !important;
}

/* Warning message styling */
.ph-text-red-500 {
  color: #ef4444;
}

/* Button styling */
button.ph-bg-primary {
  letter-spacing: 0.025em;
  transition: background-color 0.2s;
}

button.ph-bg-primary:hover {
  background-color: #4338ca;
}

button.ph-text-gray-500:hover {
  color: #374151;
  background-color: #f3f4f6;
}
</style>