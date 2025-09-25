import { Injectable } from '@angular/core';
import { Actions, Effect, ofType } from '@ngrx/effects';
import { Observable } from 'rxjs';
import { Action, Store } from '@ngrx/store';
import { map } from 'rxjs/operators';
import { AppState } from '../reducers/index';
import * as notification from '../actions/notification';
import { Toastr } from '../models/toastr';

@Injectable()
export class NotificationEffects {
  constructor(
    private actions$: Actions,
    private store: Store<AppState>
  ) {}

  @Effect() showProgress$: Observable<Action> = this.actions$.pipe(
    ofType<notification.ShowProgressAction>(notification.ActionTypes.SHOW_PROGRESS),
    map(() => new notification.ShowProgressSuccessAction())
  )
  
  @Effect() completeProgress$: Observable<Action> = this.actions$.pipe(
    ofType<notification.CompleteProgressAction>(notification.ActionTypes.COMPLETE_PROGRESS),
    map(() => new notification.CompleteProgressSuccessAction())
  )

  @Effect() showNotification$: Observable<Action> = this.actions$.pipe(
    ofType<notification.PopNotificationAction>(notification.ActionTypes.POP_NOTIFICATION),
    map(action => action.payload),
    map((toastr: Toastr) => new notification.PopNotificationSuccessAction(toastr))
  )

}
