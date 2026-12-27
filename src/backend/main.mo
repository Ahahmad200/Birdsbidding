import List "mo:core/List";

import AuthTypes "types/auth";
import CropTypes "types/crops";
import LivestockTypes "types/livestock";
import InventoryTypes "types/inventory";
import TaskTypes "types/tasks";
import FinanceTypes "types/finance";

import AuthMixin "mixins/auth-api";
import CropsMixin "mixins/crops-api";
import LivestockMixin "mixins/livestock-api";
import InventoryMixin "mixins/inventory-api";
import TasksMixin "mixins/tasks-api";
import FinanceMixin "mixins/finance-api";
import WeatherMixin "mixins/weather-api";
import DashboardMixin "mixins/dashboard-api";

actor {
  // --- Auth state ---
  let users = List.empty<AuthTypes.UserProfile>();

  // --- Crop state ---
  let crops = List.empty<CropTypes.Crop>();
  var nextCropId : Nat = 1;

  // --- Livestock state ---
  let livestock = List.empty<LivestockTypes.Livestock>();
  let healthRecords = List.empty<LivestockTypes.HealthRecord>();
  var nextLivestockId : Nat = 1;
  var nextHealthRecordId : Nat = 1;

  // --- Inventory state ---
  let inventoryItems = List.empty<InventoryTypes.InventoryItem>();
  let inventoryHistory = List.empty<InventoryTypes.InventoryHistory>();
  var nextItemId : Nat = 1;
  var nextHistoryId : Nat = 1;

  // --- Task state ---
  let tasks = List.empty<TaskTypes.Task>();
  var nextTaskId : Nat = 1;

  // --- Finance state ---
  let transactions = List.empty<FinanceTypes.Transaction>();
  var nextTransactionId : Nat = 1;

  // --- Mixin composition ---
  include AuthMixin(users);
  include CropsMixin(crops, users, nextCropId);
  include LivestockMixin(livestock, healthRecords, users, nextLivestockId, nextHealthRecordId);
  include InventoryMixin(inventoryItems, inventoryHistory, users, nextItemId, nextHistoryId);
  include TasksMixin(tasks, users, nextTaskId);
  include FinanceMixin(transactions, users, nextTransactionId);
  include WeatherMixin();
  include DashboardMixin(crops, livestock, tasks, inventoryItems, transactions);
};
