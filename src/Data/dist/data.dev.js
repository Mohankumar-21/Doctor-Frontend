"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.adminMenu = exports.UserMenu = void 0;
var UserMenu = [{
  name: 'Home',
  path: '/',
  icon: "fa-solid fa-house"
}, {
  name: 'Appointments',
  path: '/appointment',
  icon: "fa-solid fa-list"
}, {
  name: 'Apply Doctor',
  path: '/apply-doctor',
  icon: "fa-solid fa-user-doctor"
}, {
  name: 'Profile',
  path: '/profile',
  icon: "fa-solid fa-user"
}]; //admin menu

exports.UserMenu = UserMenu;
var adminMenu = [{
  name: 'Home',
  path: '/',
  icon: "fa-solid fa-house"
}, {
  name: 'Doctors',
  path: '/admin/doctors',
  icon: "fa-solid fa-user-doctor"
}, {
  name: 'Users',
  path: '/admin/users',
  icon: "fa-solid fa-user"
}, {
  name: 'Profile',
  path: '/profile',
  icon: "fa-solid fa-user"
}];
exports.adminMenu = adminMenu;