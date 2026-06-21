export interface Protocol {
	id: number;
	name: string;
	category: string;
	equipment: string | null;
	key_points: string[];
	protocol_adapted_from?: string | null;
	test_protocol?: string[];
	video_url?: string;
	page_data?: string | null;
}

export interface BodyPart {
	id: number;
	name: string | null;
	icon: string;
	protocol_count: number;
	protocols: Protocol[];
}

export interface BodyPartWithProtocols {
	id: number;
	name: string;
	protocols: Array<{ id: number; video_url?: string | null; page_data?: string | null; [key: string]: unknown }>;
}

export interface ProtocolsPageData {
	body_parts: BodyPart[];
}

export interface BodyPartResponse {
	protocols: Protocol[];
}
