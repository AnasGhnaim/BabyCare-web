import { seedInvitations, seedMembers, seedNurseries, seedUsers } from './seed'
import { seedPayments, seedPlans, seedSubscriptions } from './seed-billing'
import {
  seedAssignments,
  seedChildren,
  seedGuardians,
  seedGuardianUsers,
  seedPickups,
  seedRooms,
  seedTeacherMembers,
  seedTeacherUsers,
} from './seed-people'
import { seedActivities, seedAttendance, seedMedicationAuths, seedReports } from './seed-records'

/** In-memory database; resets on page reload. Only features/<feature>/api.ts may touch it. */
export const db = {
  users: structuredClone([...seedUsers, ...seedTeacherUsers, ...seedGuardianUsers]),
  nurseries: structuredClone(seedNurseries),
  members: structuredClone([...seedMembers, ...seedTeacherMembers]),
  invitations: structuredClone(seedInvitations),
  plans: structuredClone(seedPlans),
  subscriptions: structuredClone(seedSubscriptions),
  payments: structuredClone(seedPayments),
  rooms: structuredClone(seedRooms),
  children: structuredClone(seedChildren),
  guardians: structuredClone(seedGuardians),
  assignments: structuredClone(seedAssignments),
  pickups: structuredClone(seedPickups),
  attendance: structuredClone(seedAttendance),
  activities: structuredClone(seedActivities),
  medicationAuths: structuredClone(seedMedicationAuths),
  reports: structuredClone(seedReports),
}
