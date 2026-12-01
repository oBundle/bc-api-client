// Generated from https://docs.bigcommerce.com/openapi/admin-management-infrastructure-hosting.json by scripts/generate.ts. Do not edit.

export interface paths {
    "/v3/infrastructure/projects": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List Projects
         * @description Returns a list of infrastructure hosting projects for the store. Supports cursor-based pagination and filtering.
         */
        get: operations["projects_listProjects"];
        put?: never;
        /**
         * Create a Project
         * @description Creates a new infrastructure hosting project. A store can hold a limited number of projects; creating one past that limit returns a `422`.
         */
        post: operations["projects_createProject"];
        /**
         * Delete Projects
         * @description Deletes one or more infrastructure hosting projects by UUID. The `project_uuid:in` query parameter is required.
         */
        delete: operations["projects_deleteProjects"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/infrastructure/projects/{project_uuid}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        /**
         * Delete a Project
         * @description Deletes a single infrastructure hosting project by UUID.
         */
        delete: operations["projects_deleteProject"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/infrastructure/projects/{project_uuid}/domains": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List Domains
         * @description Returns the custom domains added to a project, along with each domain's verification status. Supports filtering by domain name and verification status.
         */
        get: operations["domains_listDomains"];
        put?: never;
        /**
         * Add a Domain
         * @description Adds a custom domain to a project. Adding a domain triggers DNS verification and binds the domain in the routing layer. The domain starts in the `pending` verification status until DNS propagation and hostname validation completes.
         *
         *     The response's `data.pointing_records` object contains the DNS records that point the domain at the project: use the `CNAME` record value for a subdomain, or the `A` record value for an apex domain. This is the only endpoint that returns the pointing records, so store them before moving on. The [Get a Domain](#get-a-domain) and [List Domains](#list-domains) endpoints don't return them.
         *
         *     If the domain is already bound to a different store, this endpoint returns a `409 Conflict` whose `meta.ownership_verification` contains the TXT record you must publish before claiming the domain with the [Claim a Domain](#claim-a-domain) endpoint.
         */
        post: operations["domains_addDomain"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/infrastructure/projects/{project_uuid}/domains/{domain}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get a Domain
         * @description Returns a single custom domain and its verification status.
         */
        get: operations["domains_getDomain"];
        put?: never;
        post?: never;
        /**
         * Remove a Domain
         * @description Removes a custom domain from a project. This unbinds the domain from the routing layer and stops serving traffic for it.
         */
        delete: operations["domains_deleteDomain"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/infrastructure/projects/{project_uuid}/domains/{domain}/claim": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Claim a Domain
         * @description Claims ownership of a custom domain that is bound to a different store. Before calling this endpoint, publish the ownership-verification TXT record returned by the [Add a Domain](#add-a-domain) endpoint's `409` response. Once the TXT record is verified, the domain is released from the other store and bound to this project.
         */
        post: operations["domains_claimDomain"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/infrastructure/projects/{project_uuid}/domains/{domain}/transfer": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Transfer a Domain
         * @description Transfers a custom domain from its current project to another project in the same store. The source project is the `{project_uuid}` in the path; the destination project is supplied in the request body. The destination project must differ from the source project.
         */
        post: operations["domains_transferDomain"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/infrastructure/deployments": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Create a Deployment
         * @description Creates a new deployment for an infrastructure hosting project. You must first generate an upload signature and upload your deployment artifact before creating a deployment.
         *
         *     Only one deployment can be in progress per project at a time. If a deployment is already in progress, the API returns a `409 Conflict` response.
         */
        post: operations["deployments_createDeployment"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/infrastructure/deployments/uploads": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Generate Upload Signature
         * @description Generates a pre-signed upload URL for uploading deployment artifacts. Use the returned `upload_url` to upload your deployment package, then pass the `upload_uuid` when creating a deployment.
         *
         *     Send an empty JSON object (`{}`) as the request body. Omitting the body returns a `400 Bad Request` response.
         */
        post: operations["deployments_generateUploadSignature"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/infrastructure/deployments/{deployment_uuid}/events": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get Deployment Event Stream
         * @description Opens a server-sent events (SSE) stream that delivers real-time deployment progress updates. The stream remains open until the deployment completes, fails, or the connection times out (30 seconds).
         *
         *     Each event is a JSON object delivered as an SSE `data` field. Parse the `data` value as JSON before reading the fields below.
         *
         *     ### Event payload
         *
         *     | Field | Type | Description |
         *     |---|---|---|
         *     | `deployment_uuid` | string | The UUID of the deployment the event belongs to. |
         *     | `deployment_status` | string | One of `queued`, `in_progress`, `failed`, or `completed`. |
         *     | `event` | object | The current step and progress. Omitted when no step information is available yet. |
         *     | `event.step` | string | One of `initializing`, `downloading`, `unzipping`, `processing`, `deploying`, `finalizing`, or `complete`. |
         *     | `event.progress` | integer | Percentage complete, from 0 to 100. |
         *     | `error` | object | Present only when `deployment_status` is `failed`. Contains a numeric `code`. |
         *
         *     If the deployment cannot be found after the stream opens, the stream delivers a single event whose `data` is `{"error": "The requested deployment was not found."}` and then closes.
         *     | `deployment_hostnames` | array of strings | Hostnames serving the deployment. Always present, but empty (`[]`) until the deployment reaches `finalizing`. Prefix the first entry with `https://` to build the deployment URL. |
         *
         *     Not every step appears in every deployment, so drive any progress display from the `event.step` and `event.progress` values as they arrive rather than expecting a fixed sequence.
         *
         *     ### Deployment error codes
         *
         *     When `deployment_status` is `failed`, `error.code` identifies the failure reason:
         *
         *     | Code | Meaning | What to do |
         *     |---|---|---|
         *     | `10` | An internal error occurred while processing the deployment. | Retry the deployment. If it keeps failing, contact support. |
         *     | `20` | The uploaded bundle could not be retrieved. | Usually transient — retry the deployment. |
         *     | `30` | The bundle could not be extracted. | The archive is corrupted, or the build output exceeds the size limits (64 MB compressed, 512 MB uncompressed). Reduce your build size or rebuild and redeploy. |
         *     | `40` | The build output is invalid. | Check that `worker.js` is 64 MB or smaller, that no individual asset exceeds 25 MB, and that the bundle contains no more than 1,000 files. |
         *     | `50` | The deployment step failed. | Usually transient — retry the deployment. If it persists, contact support. |
         *     | `60` | The code deployed, but the deployment URL could not be determined. | Retry the deployment. If it persists, contact support. |
         *
         *     Treat any other code as an unexpected failure: retry the deployment, and contact support if it persists.
         */
        get: operations["deployments_getDeploymentEventStream"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/infrastructure/logs/{project_uuid}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Query Logs
         * @description Returns historical worker logs for a project within a time window. Supports filtering by HTTP method, status code, URL, and minimum severity level, plus cursor-based pagination.
         *
         *     The `start` and `end` query parameters are both required, and the window between them cannot exceed 7 days.
         *
         *     > **Note**: To stream logs in real time instead, use the [Tail Worker Logs](#tail-worker-logs) endpoint.
         */
        get: operations["logs_queryLogs"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v3/infrastructure/logs/{project_uuid}/tail": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Tail Worker Logs
         * @description Opens a server-sent events (SSE) stream that delivers real-time worker logs for a project. The stream includes log messages, request data, and exception information. A keep-alive is sent every 15 seconds. The stream times out after 5 minutes (300 seconds).
         *
         *     Each event is a JSON object delivered as an SSE `data` field. Parse the `data` value as JSON before reading the fields described in the response schema.
         *
         *     If the project cannot be found after the stream opens, the stream delivers a single event whose `data` is `{"error": "The requested project was not found."}` and then closes.
         *
         *     > **Note**: This endpoint is served from the streaming API server, not the main API gateway.
         */
        get: operations["logs_tailWorkerLogs"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
}
export type webhooks = Record<string, never>;
export interface components {
    schemas: {
        /**
         * Project
         * @description An infrastructure hosting project.
         */
        Project: {
            /**
             * Format: uuid
             * @description The unique identifier for the project.
             */
            uuid?: string;
            /** @description The name of the project. */
            name?: string;
            /** @description The hostnames the project's deployments are served from. Populated asynchronously after provisioning: this is empty or omitted immediately after a project is created and until its first deployment completes. */
            deployment_hostnames?: string[];
            /**
             * Format: date-time
             * @description The date the project was created, in RFC 3339 format.
             */
            date_created?: string;
            /**
             * Format: date-time
             * @description The date the project was last modified, in RFC 3339 format.
             */
            date_modified?: string;
        };
        /** CursorPaginationMetaCursorPaginationLinks */
        CursorPaginationMetaCursorPaginationLinks: {
            /** @description The relative URL for the previous page. */
            previous?: string;
            /** @description The relative URL for the next page. */
            next?: string;
        };
        /** CursorPaginationMetaCursorPagination */
        CursorPaginationMetaCursorPagination: {
            /** @description The number of items in the current page. */
            count?: number;
            /** @description The number of items per page. */
            per_page?: number;
            /** @description The cursor marking the start of the current page. */
            start_cursor?: string;
            /** @description The cursor marking the end of the current page. */
            end_cursor?: string;
            links?: components["schemas"]["CursorPaginationMetaCursorPaginationLinks"];
        };
        /**
         * CursorPaginationMeta
         * @description Meta information including cursor-based pagination.
         */
        CursorPaginationMeta: {
            cursor_pagination?: components["schemas"]["CursorPaginationMetaCursorPagination"];
        };
        /** Projects_listProjects_Response_200 */
        Projects_listProjects_Response_200: {
            data?: components["schemas"]["Project"][];
            meta?: components["schemas"]["CursorPaginationMeta"];
        };
        /**
         * ErrorResponseErrors
         * @description Additional error details.
         */
        ErrorResponseErrors: Record<string, unknown>;
        /**
         * ErrorResponse
         * @description Error payload for the BigCommerce API.
         */
        ErrorResponse: {
            /** @description The HTTP status code. */
            status?: number;
            /** @description A description of the error. */
            title?: string;
            /** @description A URL identifying the error type. */
            type?: string;
            /** @description Additional error details. */
            errors?: components["schemas"]["ErrorResponseErrors"];
            /** @description Additional structured context for the error, such as the ownership-verification TXT record to publish, the conflicting `project_uuid`, or the domain `limit` and `current` count. */
            meta?: {
                [key: string]: unknown;
            };
        };
        /** CreateProjectRequest */
        CreateProjectRequest: {
            /** @description The name for the new project. */
            name: string;
        };
        /**
         * EmptyMeta
         * @description Empty meta object.
         */
        EmptyMeta: Record<string, unknown>;
        /** Projects_createProject_Response_201 */
        Projects_createProject_Response_201: {
            data?: components["schemas"]["Project"];
            meta?: components["schemas"]["EmptyMeta"];
        };
        /**
         * InfrastructureProjectsProjectUuidDomainsGetParametersVerificationStatus
         * @enum {string}
         */
        InfrastructureProjectsProjectUuidDomainsGetParametersVerificationStatus: "pending" | "verified" | "failed";
        /**
         * DomainVerificationStatus
         * @description The rolled-up DNS verification and SSL state of the domain.
         *     - `pending`: Verification is in progress, awaiting DNS propagation.
         *     - `verified`: The domain is verified and serving traffic.
         *     - `failed`: Verification failed.
         *     - `unknown`: The verification state could not be determined.
         * @enum {string}
         */
        DomainVerificationStatus: "pending" | "verified" | "failed" | "unknown";
        /**
         * Domain
         * @description A custom domain bound to an infrastructure hosting project.
         */
        Domain: {
            /** @description The custom domain name. */
            domain?: string;
            /**
             * Format: uuid
             * @description The UUID of the project the domain is bound to.
             */
            project_uuid?: string;
            /**
             * @description The rolled-up DNS verification and SSL state of the domain.
             *     - `pending`: Verification is in progress, awaiting DNS propagation.
             *     - `verified`: The domain is verified and serving traffic.
             *     - `failed`: Verification failed.
             *     - `unknown`: The verification state could not be determined.
             */
            verification_status?: components["schemas"]["DomainVerificationStatus"];
        };
        /** Domains_listDomains_Response_200 */
        Domains_listDomains_Response_200: {
            data?: components["schemas"]["Domain"][];
            meta?: components["schemas"]["EmptyMeta"];
        };
        /** Domains_getDomain_Response_200 */
        Domains_getDomain_Response_200: {
            data?: components["schemas"]["Domain"];
            meta?: components["schemas"]["EmptyMeta"];
        };
        /** AddDomainRequest */
        AddDomainRequest: {
            /** @description The custom domain name to add to the project. */
            domain: string;
        };
        /**
         * DomainWithPointingRecordsVerificationStatus
         * @description The rolled-up DNS verification and SSL state of the domain.
         *     - `pending`: Verification is in progress, awaiting DNS propagation.
         *     - `verified`: The domain is verified and serving traffic.
         *     - `failed`: Verification failed.
         *     - `unknown`: The verification state could not be determined.
         * @enum {string}
         */
        DomainWithPointingRecordsVerificationStatus: "pending" | "verified" | "failed" | "unknown";
        /**
         * PointingRecords
         * @description The DNS records that point the domain at the project. Publish the `CNAME` record for a subdomain, or the `A` record for an apex domain, where most DNS providers don't allow a `CNAME`.
         */
        PointingRecords: {
            /** @description The store's IP address, for use as the value of an `A` record. */
            a_record_value?: string;
            /** @description The project's worker URL, for use as the value of a `CNAME` record. */
            cname_record_value?: string;
        };
        /**
         * DomainWithPointingRecords
         * @description A custom domain bound to an infrastructure hosting project.
         */
        DomainWithPointingRecords: {
            /** @description The custom domain name. */
            domain?: string;
            /**
             * Format: uuid
             * @description The UUID of the project the domain is bound to.
             */
            project_uuid?: string;
            /**
             * @description The rolled-up DNS verification and SSL state of the domain.
             *     - `pending`: Verification is in progress, awaiting DNS propagation.
             *     - `verified`: The domain is verified and serving traffic.
             *     - `failed`: Verification failed.
             *     - `unknown`: The verification state could not be determined.
             */
            verification_status?: components["schemas"]["DomainWithPointingRecordsVerificationStatus"];
            pointing_records?: components["schemas"]["PointingRecords"];
        };
        /** Domains_addDomain_Response_201 */
        Domains_addDomain_Response_201: {
            data?: components["schemas"]["DomainWithPointingRecords"];
            meta?: components["schemas"]["EmptyMeta"];
        };
        /** TransferDomainRequest */
        TransferDomainRequest: {
            /**
             * Format: uuid
             * @description The UUID of the destination project to transfer the domain to. Must differ from the source project in the path.
             */
            new_project_uuid: string;
        };
        /**
         * EnvironmentVariableType
         * @description The type of environment variable.
         *     - `plain_text`: A regular environment variable visible in responses.
         *     - `secret`: A sensitive environment variable that is encrypted and not returned in responses.
         * @enum {string}
         */
        EnvironmentVariableType: "plain_text" | "secret";
        /** EnvironmentVariable */
        EnvironmentVariable: {
            /**
             * @description The type of environment variable.
             *     - `plain_text`: A regular environment variable visible in responses.
             *     - `secret`: A sensitive environment variable that is encrypted and not returned in responses.
             */
            type: components["schemas"]["EnvironmentVariableType"];
            /** @description The name of the environment variable. */
            key: string;
            /** @description The value of the environment variable. */
            value: string;
        };
        /** CreateDeploymentRequest */
        CreateDeploymentRequest: {
            /** @description The UUID of the uploaded deployment artifact, obtained from the Generate Upload Signature endpoint. */
            upload_uuid: string;
            /**
             * Format: uuid
             * @description The UUID of the project to deploy to.
             */
            project_uuid: string;
            /** @description Optional environment variables to set for this deployment. */
            environment_variables?: components["schemas"]["EnvironmentVariable"][] | null;
        };
        /** CreateDeploymentResponse */
        CreateDeploymentResponse: {
            /**
             * Format: uuid
             * @description The unique identifier of the newly created deployment.
             */
            deployment_uuid?: string;
        };
        /** Deployments_createDeployment_Response_201 */
        Deployments_createDeployment_Response_201: {
            data?: components["schemas"]["CreateDeploymentResponse"];
            meta?: components["schemas"]["EmptyMeta"];
        };
        /**
         * GenerateUploadSignatureRequest
         * @description An empty object. This endpoint takes no request fields, but the body is required.
         */
        GenerateUploadSignatureRequest: Record<string, unknown>;
        /** UploadSignatureResponse */
        UploadSignatureResponse: {
            /**
             * Format: uri
             * @description The pre-signed URL to upload the deployment artifact to.
             */
            upload_url?: string;
            /** @description The UUID identifying this upload. Pass this value when creating a deployment. */
            upload_uuid?: string;
        };
        /** Deployments_generateUploadSignature_Response_200 */
        Deployments_generateUploadSignature_Response_200: {
            data?: components["schemas"]["UploadSignatureResponse"];
            meta?: components["schemas"]["EmptyMeta"];
        };
        /**
         * DeploymentEventDeploymentStatus
         * @description The current status of the deployment.
         * @enum {string}
         */
        DeploymentEventDeploymentStatus: "queued" | "in_progress" | "failed" | "completed";
        /**
         * DeploymentEventEventStep
         * @description The current step in the deployment process.
         * @enum {string}
         */
        DeploymentEventEventStep: "initializing" | "downloading" | "unzipping" | "processing" | "deploying" | "finalizing" | "complete";
        /**
         * DeploymentEventEvent
         * @description Details about the current deployment step and progress. Omitted when no step information is available yet.
         */
        DeploymentEventEvent: {
            /** @description The current step in the deployment process. */
            step?: components["schemas"]["DeploymentEventEventStep"];
            /** @description The progress percentage of the deployment. */
            progress?: number;
        };
        /**
         * DeploymentEventErrorCode
         * @description An error code identifying the failure reason. Treat any other code as an unexpected failure.
         *     - `10`: An internal error occurred while processing the deployment.
         *     - `20`: The uploaded bundle could not be retrieved.
         *     - `30`: The bundle could not be extracted, either because the archive is corrupted or because the build output exceeds the size limits (64 MB compressed, 512 MB uncompressed).
         *     - `40`: The build output is invalid: `worker.js` exceeds 64 MB, an individual asset exceeds 25 MB, or the bundle contains more than 1,000 files.
         *     - `50`: The deployment step failed.
         *     - `60`: The code deployed, but the deployment URL could not be determined.
         * @enum {string}
         */
        DeploymentEventErrorCode: "10" | "20" | "30" | "40" | "50" | "60";
        /**
         * DeploymentEventError
         * @description Error information if the deployment failed. Present only when `deployment_status` is `failed`.
         */
        DeploymentEventError: {
            /**
             * @description An error code identifying the failure reason. Treat any other code as an unexpected failure.
             *     - `10`: An internal error occurred while processing the deployment.
             *     - `20`: The uploaded bundle could not be retrieved.
             *     - `30`: The bundle could not be extracted, either because the archive is corrupted or because the build output exceeds the size limits (64 MB compressed, 512 MB uncompressed).
             *     - `40`: The build output is invalid: `worker.js` exceeds 64 MB, an individual asset exceeds 25 MB, or the bundle contains more than 1,000 files.
             *     - `50`: The deployment step failed.
             *     - `60`: The code deployed, but the deployment URL could not be determined.
             */
            code?: components["schemas"]["DeploymentEventErrorCode"];
        };
        /**
         * DeploymentEvent
         * @description A deployment event delivered via server-sent events.
         */
        DeploymentEvent: {
            /**
             * Format: uuid
             * @description The UUID of the deployment.
             */
            deployment_uuid: string;
            /** @description The current status of the deployment. */
            deployment_status: components["schemas"]["DeploymentEventDeploymentStatus"];
            /** @description Details about the current deployment step and progress. Omitted when no step information is available yet. */
            event?: components["schemas"]["DeploymentEventEvent"];
            /** @description Error information if the deployment failed. Present only when `deployment_status` is `failed`. */
            error?: components["schemas"]["DeploymentEventError"];
            /** @description The hostnames serving the deployment. Always present, but empty until the deployment reaches `finalizing`. Prefix the first entry with `https://` to build the deployment URL. */
            deployment_hostnames: string[];
        };
        /**
         * InfrastructureLogsProjectUuidGetParametersLevelMin
         * @enum {string}
         */
        InfrastructureLogsProjectUuidGetParametersLevelMin: "debug" | "info" | "warn" | "error";
        /**
         * LogEntryLevel
         * @description The severity level of the log entry.
         * @enum {string}
         */
        LogEntryLevel: "debug" | "info" | "warn" | "error" | "unknown";
        /**
         * LogEntryRequest
         * @description HTTP request information associated with this log entry, if applicable.
         */
        LogEntryRequest: {
            /** @description The HTTP method. */
            method?: string;
            /** @description The request URL. */
            url?: string;
            /** @description The HTTP response status code. */
            status_code?: number;
        };
        /**
         * LogEntry
         * @description A single historical worker log entry returned by the Query Logs endpoint.
         */
        LogEntry: {
            /** @description The unique identifier for this log entry. */
            id?: string;
            /**
             * Format: date-time
             * @description The timestamp of the log entry, in RFC 3339 format.
             */
            timestamp?: string | null;
            /** @description The severity level of the log entry. */
            level?: components["schemas"]["LogEntryLevel"];
            /** @description The log message content. */
            messages?: string[];
            /** @description Whether this log entry represents an exception. */
            is_exception?: boolean;
            /** @description The name or type of the exception, if `is_exception` is `true`. Empty otherwise. */
            exception_name?: string;
            /** @description HTTP request information associated with this log entry, if applicable. */
            request?: components["schemas"]["LogEntryRequest"] | null;
        };
        /** Logs_queryLogs_Response_200 */
        Logs_queryLogs_Response_200: {
            data?: components["schemas"]["LogEntry"][];
            meta?: components["schemas"]["CursorPaginationMeta"];
        };
        /**
         * WorkerLogEventRequest
         * @description HTTP request information associated with this log entry. Omitted when the log event is not tied to an HTTP request.
         */
        WorkerLogEventRequest: {
            /** @description The HTTP method. */
            method: string;
            /** @description The request URL. */
            url: string;
            /** @description The HTTP response status code. */
            status_code: number;
        };
        /**
         * WorkerLogEventLogsItemsLevel
         * @description The severity level of the log message. `unknown` is returned for levels the API does not recognize.
         * @enum {string}
         */
        WorkerLogEventLogsItemsLevel: "debug" | "info" | "warn" | "error" | "unknown";
        /** WorkerLogEventLogsItems */
        WorkerLogEventLogsItems: {
            /**
             * Format: date-time
             * @description The timestamp of the log message. Omitted when not available.
             */
            timestamp?: string;
            /** @description The severity level of the log message. `unknown` is returned for levels the API does not recognize. */
            level: components["schemas"]["WorkerLogEventLogsItemsLevel"];
            /** @description The log message content. */
            messages: string[];
        };
        /** WorkerLogEventExceptionsItems */
        WorkerLogEventExceptionsItems: {
            /**
             * Format: date-time
             * @description The timestamp of the exception. Omitted when not available.
             */
            timestamp?: string;
            /** @description The name or type of the exception. */
            name: string;
            /** @description The exception message. */
            message: string;
        };
        /**
         * WorkerLogEvent
         * @description A worker log event delivered via server-sent events.
         */
        WorkerLogEvent: {
            /**
             * Format: uuid
             * @description The unique identifier for this log event.
             */
            uuid: string;
            /**
             * Format: uuid
             * @description The UUID of the project this log belongs to.
             */
            project_uuid: string;
            /** @description HTTP request information associated with this log entry. Omitted when the log event is not tied to an HTTP request. */
            request?: components["schemas"]["WorkerLogEventRequest"];
            /** @description Log messages associated with this event. */
            logs: components["schemas"]["WorkerLogEventLogsItems"][];
            /** @description Exceptions that occurred during request processing. */
            exceptions: components["schemas"]["WorkerLogEventExceptionsItems"][];
            /**
             * Format: date-time
             * @description The timestamp of the overall log event. Omitted when not available.
             */
            timestamp?: string;
        };
    };
    responses: never;
    parameters: never;
    requestBodies: never;
    headers: never;
    pathItems: never;
}
export type $defs = Record<string, never>;
export interface operations {
    projects_listProjects: {
        parameters: {
            query?: {
                /** @description The number of results to return per page. Defaults to 50. */
                limit?: number;
                /** @description Cursor for forward pagination. Returns results after this cursor. */
                after?: string;
                /** @description Cursor for backward pagination. Returns results before this cursor. */
                before?: string;
                /** @description A comma-separated list of project UUIDs by which to filter. For example, `?uuid:in=uuid1,uuid2`. */
                "uuid:in"?: string;
                /** @description Filter projects by name using a partial match. */
                "name:like"?: string;
                /** @description Filter for projects created after this date. RFC 3339 format, for example `2024-01-01T00:00:00Z`. */
                "date_created:min"?: string;
                /** @description Filter for projects created before this date. RFC 3339 format, for example `2024-12-31T23:59:59Z`. */
                "date_created:max"?: string;
                /** @description Filter for projects modified after this date. RFC 3339 format. */
                "date_modified:min"?: string;
                /** @description Filter for projects modified before this date. RFC 3339 format. */
                "date_modified:max"?: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description The request completed successfully. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Projects_listProjects_Response_200"];
                };
            };
            /** @description A query parameter is not a valid filter. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
        };
    };
    projects_createProject: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": components["schemas"]["CreateProjectRequest"];
            };
        };
        responses: {
            /** @description The project was created successfully. */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Projects_createProject_Response_201"];
                };
            };
            /** @description A project with this name already exists. */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description The project could not be created because the store has reached the maximum number of projects it is allowed. Delete an unused project before creating a new one. The `title` states the limit. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
        };
    };
    projects_deleteProjects: {
        parameters: {
            query: {
                /** @description A comma-separated list of project UUIDs to delete. For example, `?project_uuid:in=uuid1,uuid2`. */
                "project_uuid:in": string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description The projects were deleted successfully. UUIDs that don't match a project in this store are ignored, so the request also succeeds when none of the projects exist. No content is returned. */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": Record<string, unknown>;
                };
            };
            /** @description The request could not be processed. This occurs when `project_uuid:in` is missing or when any value in it is not a valid UUID. For an invalid UUID, `errors` is keyed by the UUID's zero-based position in the list. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
        };
    };
    projects_deleteProject: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description The UUID of the project to delete. */
                project_uuid: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description The project was deleted successfully, or no project with this UUID exists in this store. No content is returned. */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": Record<string, unknown>;
                };
            };
            /** @description The `project_uuid` is not a valid UUID. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
        };
    };
    domains_listDomains: {
        parameters: {
            query?: {
                /** @description A comma-separated list of domain names by which to filter. For example, `?domain:in=shop.example.com,www.example.com`. */
                "domain:in"?: string;
                /** @description Filter domains by verification status. */
                verification_status?: components["schemas"]["InfrastructureProjectsProjectUuidDomainsGetParametersVerificationStatus"];
            };
            header?: never;
            path: {
                /** @description The UUID of the project whose domains to list. */
                project_uuid: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description The request completed successfully. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Domains_listDomains_Response_200"];
                };
            };
            /** @description A query parameter is not allowed or has an invalid value. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
        };
    };
    domains_addDomain: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description The UUID of the project to add the domain to. */
                project_uuid: string;
            };
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": components["schemas"]["AddDomainRequest"];
            };
        };
        responses: {
            /** @description The domain was added successfully. */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Domains_addDomain_Response_201"];
                };
            };
            /** @description The specified project was not found. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description The domain could not be added because of a conflict. This occurs when the domain is already added to this project, is bound to another project in this store (use the [Transfer a Domain](#transfer-a-domain) endpoint), is bound to a different store (verify ownership with the [Claim a Domain](#claim-a-domain) endpoint), is already in use on BigCommerce, or another operation is in progress for the domain. */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description The domain could not be added because it is reserved or the project has reached its custom domain limit. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
        };
    };
    domains_getDomain: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description The UUID of the project the domain belongs to. */
                project_uuid: string;
                /** @description The custom domain name. */
                domain: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description The request completed successfully. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Domains_getDomain_Response_200"];
                };
            };
            /** @description The domain was not found for this project. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
        };
    };
    domains_deleteDomain: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description The UUID of the project the domain belongs to. */
                project_uuid: string;
                /** @description The custom domain name to remove. */
                domain: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description The domain was removed successfully. No content is returned. */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": Record<string, unknown>;
                };
            };
            /** @description The specified project was not found. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
        };
    };
    domains_claimDomain: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description The UUID of the project to claim the domain for. */
                project_uuid: string;
                /** @description The custom domain name to claim. */
                domain: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description The domain was claimed successfully. No content is returned. */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": Record<string, unknown>;
                };
            };
            /** @description The specified project was not found. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description The domain could not be claimed because of a conflict. This occurs when the domain is not bound to any project, is already bound to another project in this store (use the [Transfer a Domain](#transfer-a-domain) endpoint), or another operation is in progress for the domain. */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description The domain could not be claimed because ownership verification failed or the claim would exceed the project's custom domain limit. When verification fails, `meta.ownership_verification` contains the TXT record to publish. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
        };
    };
    domains_transferDomain: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description The UUID of the source project the domain is currently bound to. */
                project_uuid: string;
                /** @description The custom domain name to transfer. */
                domain: string;
            };
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": components["schemas"]["TransferDomainRequest"];
            };
        };
        responses: {
            /** @description The domain was transferred successfully. No content is returned. */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": Record<string, unknown>;
                };
            };
            /** @description The destination project is the same as the source project. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description The source or destination project was not found. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description The domain could not be transferred because of a conflict. This occurs when the domain is not bound to any project in this store, is not owned by the source project, or another operation is in progress for the domain. */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Transferring the domain would exceed the destination project's custom domain limit. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
        };
    };
    deployments_createDeployment: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": components["schemas"]["CreateDeploymentRequest"];
            };
        };
        responses: {
            /** @description The deployment was created successfully. */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Deployments_createDeployment_Response_201"];
                };
            };
            /** @description A deployment is already in progress for this project. */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
        };
    };
    deployments_generateUploadSignature: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": components["schemas"]["GenerateUploadSignatureRequest"];
            };
        };
        responses: {
            /** @description The upload signature was generated successfully. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Deployments_generateUploadSignature_Response_200"];
                };
            };
        };
    };
    deployments_getDeploymentEventStream: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description The UUID of the deployment to stream events for. */
                deployment_uuid: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description A stream of server-sent events with deployment progress updates. The `data` attribute is stringified JSON. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "text/event-stream": components["schemas"]["DeploymentEvent"];
                };
            };
            /** @description The deployment UUID is not a valid UUID. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
        };
    };
    logs_queryLogs: {
        parameters: {
            query: {
                /** @description The start of the time window to query. Accepts an RFC 3339 timestamp or a Unix epoch in seconds. Must be before `end`. */
                start: string;
                /** @description The end of the time window to query. Accepts an RFC 3339 timestamp or a Unix epoch in seconds. The window between `start` and `end` cannot exceed 7 days. */
                end: string;
                /** @description Filter logs by HTTP method, for example `GET`. */
                method?: string;
                /** @description Filter logs by HTTP response status code. Must be between 100 and 599. */
                status_code?: number;
                /** @description Filter logs by a partial match on the request URL. */
                "url:like"?: string;
                /** @description Filter logs to only those at or above the given severity level. */
                "level:min"?: components["schemas"]["InfrastructureLogsProjectUuidGetParametersLevelMin"];
                /** @description The number of results to return per page. Defaults to 50. */
                limit?: number;
                /** @description Cursor for forward pagination. Returns results after this cursor. */
                after?: string;
                /** @description Cursor for backward pagination. Returns results before this cursor. */
                before?: string;
            };
            header?: never;
            path: {
                /** @description The UUID of the project to query logs for. */
                project_uuid: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description The request completed successfully. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Logs_queryLogs_Response_200"];
                };
            };
            /** @description The project UUID is not a valid UUID. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description The specified project was not found. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description The request could not be processed because a query parameter is missing or invalid, or the time window exceeds 7 days. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
        };
    };
    logs_tailWorkerLogs: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description The UUID of the project to tail logs for. */
                project_uuid: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description A stream of server-sent events with real-time worker log entries. The `data` attribute is stringified JSON. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "text/event-stream": components["schemas"]["WorkerLogEvent"];
                };
            };
            /** @description The project UUID is not a valid UUID. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
        };
    };
}
