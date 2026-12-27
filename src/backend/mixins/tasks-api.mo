import List "mo:core/List";
import Runtime "mo:core/Runtime";
import TaskTypes "../types/tasks";
import AuthTypes "../types/auth";
import Common "../types/common";

mixin (
  tasks : List.List<TaskTypes.Task>,
  users : List.List<AuthTypes.UserProfile>,
  nextTaskId : Nat,
) {
  public shared ({ caller }) func addTask(input : TaskTypes.AddTaskInput) : async TaskTypes.TaskView {
    Runtime.trap("not implemented");
  };

  public shared ({ caller }) func updateTask(id : Nat, input : TaskTypes.UpdateTaskInput) : async ?TaskTypes.TaskView {
    Runtime.trap("not implemented");
  };

  public shared ({ caller }) func deleteTask(id : Nat) : async Bool {
    Runtime.trap("not implemented");
  };

  public shared query func getTask(id : Nat) : async ?TaskTypes.TaskView {
    Runtime.trap("not implemented");
  };

  public shared query func listTasks() : async [TaskTypes.TaskView] {
    Runtime.trap("not implemented");
  };

  public shared query ({ caller }) func listMyTasks() : async [TaskTypes.TaskView] {
    Runtime.trap("not implemented");
  };

  public shared query func listTasksByAssignee(assignee : Common.UserId) : async [TaskTypes.TaskView] {
    Runtime.trap("not implemented");
  };

  public shared ({ caller }) func updateTaskStatus(id : Nat, newStatus : TaskTypes.TaskStatus) : async ?TaskTypes.TaskView {
    Runtime.trap("not implemented");
  };
};
