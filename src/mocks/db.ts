import { seedInvitations, seedMembers, seedNurseries, seedUsers } from './seed'
import { seedPayments, seedPlans, seedSubscriptions } from './seed-billing'
import {
  acceptedWebInvitations,
  mobileActivities,
  mobileAssignments,
  mobileAttendance,
  mobileChildren,
  mobileGuardians,
  mobileInvitations,
  mobileMedicationAuths,
  mobileMembers,
  mobilePickups,
  mobileReports,
  mobileUsers,
} from './seed-mobile'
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

/** Same merge as babycare-mobile/src/mocks/db.ts: web seed, then the mobile demo data on top. */
const invitations = structuredClone([...seedInvitations, ...mobileInvitations]).map((i) => ({
  ...i,
  acceptedAt: acceptedWebInvitations[i.id] ?? i.acceptedAt,
}))

/** In-memory database; resets on page reload. Only features/<feature>/api.ts may touch it. */
export const db = {
  users: structuredClone([...seedUsers, ...seedTeacherUsers, ...seedGuardianUsers, ...mobileUsers]),
  nurseries: structuredClone(seedNurseries),
  members: structuredClone([...seedMembers, ...seedTeacherMembers, ...mobileMembers]),
  invitations,
  plans: structuredClone(seedPlans),
  subscriptions: structuredClone(seedSubscriptions),
  payments: structuredClone(seedPayments),
  rooms: structuredClone(seedRooms),
  children: structuredClone([...seedChildren, ...mobileChildren]),
  guardians: structuredClone([...seedGuardians, ...mobileGuardians]),
  assignments: structuredClone([...seedAssignments, ...mobileAssignments]),
  pickups: structuredClone([...seedPickups, ...mobilePickups]),
  attendance: structuredClone([...seedAttendance, ...mobileAttendance]),
  activities: structuredClone([...seedActivities, ...mobileActivities]),
  medicationAuths: structuredClone([...seedMedicationAuths, ...mobileMedicationAuths]),
  reports: structuredClone([...seedReports, ...mobileReports]),
}
