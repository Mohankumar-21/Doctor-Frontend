"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports["default"] = void 0;

var _toolkit = require("@reduxjs/toolkit");

var _alertSlice = require("./features/alertSlice");

var _userSlice = require("./features/userSlice");

var _default = (0, _toolkit.configureStore)({
  reducer: {
    alerts: _alertSlice.alertSlice.reducer,
    user: _userSlice.userSlice.reducer
  }
});

exports["default"] = _default;