export interface PLCStatus {
  START: number
  RUN: number
  STOP: number
}

export interface RuntimeHistory {
  id: number
  time_active: number
}