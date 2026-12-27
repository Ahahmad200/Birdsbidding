import Common "common";

module {
  public type Priority = {
    #High;
    #Medium;
    #Low;
  };

  public type TaskStatus = {
    #Pending;
    #InProgress;
    #Completed;
  };

  public type Task = {
    id : Nat;
    var title : Text;
    var description : Text;
    var assignedTo : Common.UserId;
    assignedBy : Common.UserId;
    var dueDate : Common.Timestamp;
    var priority : Priority;
    var status : TaskStatus;
    var notes : Text;
    createdAt : Common.Timestamp;
    var updatedAt : Common.Timestamp;
  };

  public type TaskView = {
    id : Nat;
    title : Text;
    description : Text;
    assignedTo : Common.UserId;
    assignedBy : Common.UserId;
    dueDate : Common.Timestamp;
    priority : Priority;
    status : TaskStatus;
    notes : Text;
    createdAt : Common.Timestamp;
    updatedAt : Common.Timestamp;
  };

  public type AddTaskInput = {
    title : Text;
    description : Text;
    assignedTo : Common.UserId;
    dueDate : Common.Timestamp;
    priority : Priority;
    notes : Text;
  };

  public type UpdateTaskInput = {
    title : Text;
    description : Text;
    assignedTo : Common.UserId;
    dueDate : Common.Timestamp;
    priority : Priority;
    notes : Text;
  };
};
