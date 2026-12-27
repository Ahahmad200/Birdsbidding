import List "mo:core/List";
import Runtime "mo:core/Runtime";
import Types "../types/tasks";
import Common "../types/common";

module {
  public func addTask(
    tasks : List.List<Types.Task>,
    nextId : Nat,
    caller : Common.UserId,
    input : Types.AddTaskInput,
  ) : Types.TaskView {
    Runtime.trap("not implemented");
  };

  public func updateTask(
    tasks : List.List<Types.Task>,
    id : Nat,
    caller : Common.UserId,
    input : Types.UpdateTaskInput,
  ) : ?Types.TaskView {
    Runtime.trap("not implemented");
  };

  public func deleteTask(
    tasks : List.List<Types.Task>,
    id : Nat,
    caller : Common.UserId,
  ) : Bool {
    Runtime.trap("not implemented");
  };

  public func getTask(
    tasks : List.List<Types.Task>,
    id : Nat,
  ) : ?Types.TaskView {
    Runtime.trap("not implemented");
  };

  public func listTasks(
    tasks : List.List<Types.Task>,
  ) : [Types.TaskView] {
    Runtime.trap("not implemented");
  };

  public func listTasksByAssignee(
    tasks : List.List<Types.Task>,
    assignee : Common.UserId,
  ) : [Types.TaskView] {
    Runtime.trap("not implemented");
  };

  public func updateTaskStatus(
    tasks : List.List<Types.Task>,
    id : Nat,
    caller : Common.UserId,
    newStatus : Types.TaskStatus,
  ) : ?Types.TaskView {
    Runtime.trap("not implemented");
  };

  public func toView(task : Types.Task) : Types.TaskView {
    Runtime.trap("not implemented");
  };
};
