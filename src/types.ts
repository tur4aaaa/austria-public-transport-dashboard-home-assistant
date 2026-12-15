export interface HassEntity {
    entity_id:string;
    state:string;
    attributes:Record<string,unknown>;
}

export interface HomeAssistant {
    states: Record<string,HassEntity>;
}

export interface CardConfig{
    type:string;
    entity:string;
    title?:string;
}

export interface Departure {
    line: string;
    direction: string;
    platform: string | null;
    countdown: number | null;
    time_planned: string | null;
    time_real: string | null;
    barrier_free: boolean;
}

