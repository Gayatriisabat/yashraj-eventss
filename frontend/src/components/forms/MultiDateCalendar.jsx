"use client"

import { useEffect, useId, useRef, useState } from "react"
import { Calendar, ChevronLeft, ChevronRight, X } from "lucide-react"

const weekdays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]
const dateKey = (date) => [date.getFullYear(), String(date.getMonth() + 1).padStart(2, "0"), String(date.getDate()).padStart(2, "0")].join("-")
const formatSelectedDate = (value) => new Date(`${value}T12:00:00`).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })

export function MultiDateCalendar({ selected, onChange }) {
  const uid = useId()
  const triggerRef = useRef(null)
  const popupRef = useRef(null)
  const wasOpenRef = useRef(false)
  const [isOpen, setIsOpen] = useState(false)
  const [month, setMonth] = useState(() => {
    const today = new Date()
    return new Date(today.getFullYear(), today.getMonth(), 1)
  })
  const firstDay = month.getDay()
  const daysInMonth = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate()
  const monthLabel = month.toLocaleDateString("en-IN", { month: "long", year: "numeric" })
  const formattedDates = selected.map(formatSelectedDate).join(", ")
  const triggerId = `${uid}-date-trigger`
  const titleId = `${uid}-date-title`
  const helpId = `${uid}-date-help`

  useEffect(() => {
    if (isOpen) {
      wasOpenRef.current = true
      popupRef.current?.focus()
    } else if (wasOpenRef.current) {
      wasOpenRef.current = false
      triggerRef.current?.focus()
    }
  }, [isOpen])

  useEffect(() => {
    if (!isOpen) return
    const closeOnEscape = (event) => {
      if (event.type === "keydown" && event.key !== "Escape") return
      event.preventDefault()
      event.stopPropagation()
      setIsOpen(false)
    }
    window.addEventListener("keydown", closeOnEscape, true)
    window.addEventListener("cancel", closeOnEscape, true)
    return () => {
      window.removeEventListener("keydown", closeOnEscape, true)
      window.removeEventListener("cancel", closeOnEscape, true)
    }
  }, [isOpen])

  const toggleDate = (date) => {
    const key = dateKey(date)
    onChange(selected.includes(key) ? selected.filter((item) => item !== key) : [...selected, key].sort())
  }

  const closePopup = (event) => {
    event?.stopPropagation()
    setIsOpen(false)
  }

  return (
    <div className="form-field form-field--wide date-picker">
      <label htmlFor={triggerId}>Preferred dates <b>*</b></label>
      <button
        ref={triggerRef}
        id={triggerId}
        type="button"
        className="date-picker__trigger"
        aria-haspopup="dialog"
        aria-expanded={isOpen}
        onClick={() => setIsOpen(true)}
      >
        <span className={selected.length ? "date-picker__value" : "date-picker__value date-picker__value--placeholder"}>
          {selected.length ? formattedDates : "Select preferred dates"}
        </span>
        <span className="date-picker__icon" aria-hidden="true">
          <Calendar size={18} strokeWidth={1.75} />
        </span>
      </button>

      {isOpen && (
        <div
          className="date-picker__backdrop"
          onClick={(event) => {
            event.stopPropagation()
            if (event.target === event.currentTarget) setIsOpen(false)
          }}
        >
          <div
            ref={popupRef}
            className="date-picker__popup"
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            aria-describedby={helpId}
            tabIndex={-1}
            onClick={(event) => event.stopPropagation()}
          >
            <div className="date-picker__dialog-head">
              <div>
                <h3 id={titleId}>Preferred dates</h3>
                <p id={helpId}>Select one or more dates.</p>
              </div>
              <button type="button" className="date-picker__close" aria-label="Close calendar" onClick={closePopup}>
                <X size={15} aria-hidden="true" />
              </button>
            </div>
            <div className="date-picker__calendar">
              <div className="date-picker__heading">
                <button type="button" aria-label="Previous month" onClick={() => setMonth(new Date(month.getFullYear(), month.getMonth() - 1, 1))}><ChevronLeft size={16} aria-hidden="true" /></button>
                <strong aria-live="polite">{monthLabel}</strong>
                <button type="button" aria-label="Next month" onClick={() => setMonth(new Date(month.getFullYear(), month.getMonth() + 1, 1))}><ChevronRight size={16} aria-hidden="true" /></button>
              </div>
              <div className="date-picker__grid">
                {weekdays.map((day) => <span className="date-picker__weekday" key={day}>{day}</span>)}
                {Array.from({ length: firstDay }, (_, index) => <span key={`blank-${index}`} />)}
                {Array.from({ length: daysInMonth }, (_, index) => {
                  const date = new Date(month.getFullYear(), month.getMonth(), index + 1)
                  const key = dateKey(date)
                  return <button type="button" key={key} aria-label={date.toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long", year: "numeric" })} aria-pressed={selected.includes(key)} onClick={() => toggleDate(date)}>{index + 1}</button>
                })}
              </div>
            </div>
            <p className="date-picker__selected" aria-live="polite">{selected.length ? `Selected: ${formattedDates}` : "No dates selected yet."}</p>
            <div className="date-picker__footer">
              {selected.length > 0 && <button type="button" className="date-picker__clear" onClick={() => onChange([])}>Clear</button>}
              <button type="button" className="button button--dark date-picker__done" onClick={closePopup}>Done</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
