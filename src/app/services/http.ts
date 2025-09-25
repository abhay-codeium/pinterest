import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpErrorResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { catchError, tap, finalize } from 'rxjs/operators';
import { LoaderService } from "./loader";
import { environment } from '../../environments/environment';
import { AppState } from '../reducers/index';

@Injectable()
export class HttpService {

  constructor(
    private httpClient: HttpClient,
    public loaderService: LoaderService
  ) {
  }

  /**
   * Performs any type of http request.
   * @param url
   * @param options
   * @returns {Observable<any>}
   */
  request(url: string, options?: any): Observable<any> {
    return this.httpClient.request('GET', url, options);
  }

  /**
   * Performs a request with `get` http method.
   * @param url
   * @param options
   * @returns {Observable<>}
   */
  get(url: string, options?: any): Observable<any> {
    this.requestInterceptor();
    return this.httpClient.get(this.getFullUrl(url), this.requestOptions(options))
      .pipe(
        tap((res: any) => {
          this.onSubscribeSuccess(res);
        }),
        catchError((error: any) => {
          this.onSubscribeError(error);
          return this.onCatch(error, new Observable());
        }),
        finalize(() => {
          this.onFinally();
        })
      );
  }

  getLocal(url: string, options?: any): Observable<any> {
    return this.httpClient.get(url, options);
  }

  /**
   * Performs a request with `post` http method.
   * @param url
   * @param body
   * @param options
   * @returns {Observable<>}
   */
  post(url: string, body: any, options?: any): Observable<any> {
    this.requestInterceptor();
    return this.httpClient.post(this.getFullUrl(url), body, this.requestOptions(options))
      .pipe(
        tap((res: any) => {
          this.onSubscribeSuccess(res);
        }),
        catchError((error: any) => {
          this.onSubscribeError(error);
          return this.onCatch(error, new Observable());
        }),
        finalize(() => {
          this.onFinally();
        })
      );
  }

  /**
   * Performs a request with `put` http method.
   * @param url
   * @param body
   * @param options
   * @returns {Observable<>}
   */
  put(url: string, body: any, options?: any): Observable<any> {
    this.requestInterceptor();
    return this.httpClient.put(this.getFullUrl(url), body, this.requestOptions(options))
      .pipe(
        tap((res: any) => {
          this.onSubscribeSuccess(res);
        }),
        catchError((error: any) => {
          this.onSubscribeError(error);
          return this.onCatch(error, new Observable());
        }),
        finalize(() => {
          this.onFinally();
        })
      );
  }

  /**
   * Performs a request with `delete` http method.
   * @param url
   * @param options
   * @returns {Observable<>}
   */
  delete(url: string, options?: any): Observable<any> {
    this.requestInterceptor();
    return this.httpClient.delete(this.getFullUrl(url), this.requestOptions(options))
      .pipe(
        tap((res: any) => {
          this.onSubscribeSuccess(res);
        }),
        catchError((error: any) => {
          this.onSubscribeError(error);
          return this.onCatch(error, new Observable());
        }),
        finalize(() => {
          this.onFinally();
        })
      );
  }


  /**
   * Request options.
   * @param options
   * @returns {any}
   */
  private requestOptions(options?: any): any {
    if (options == null) {
      options = {};
    }
    if (options.headers == null) {
      options.headers = new HttpHeaders({
        'Authorization': `Basic ${environment.basic_auth_token}`,
        'X-Auth-Token': localStorage.getItem('access_token') || ''
      });
    }
    return options;
  }

  /**
   * Build API url.
   * @param url
   * @returns {string}
   */
  private getFullUrl(url: string): string {
    return environment.apiEndpoint + url;
  }

  /**
   * Request interceptor.
   */
  private requestInterceptor(): void {
    this.loaderService.showPreloader();
  }

  /**
   * Response interceptor.
   */
  private responseInterceptor(): void {
    this.loaderService.hidePreloader();
  }

  /**
   * Error handler.
   * @param error
   * @param caught
   * @returns {ErrorObservable}
   */
  private onCatch(error: any, caught: Observable<any>): Observable<any> {
    this.loaderService.popError();
    throw error;
  }

  /**
   * onSubscribeSuccess
   * @param res
   */
  private onSubscribeSuccess(res: any): void {
  }

  /**
   * onSubscribeError
   * @param error
   */
  private onSubscribeError(error: any): void {
    this.loaderService.popError();
  }

  /**
   * onFinally
   */
  private onFinally(): void {
    this.responseInterceptor();
  }
}
