/** The existing database, generated from db/baseline.sql with drizzle-kit; tests/unit/schema.test.ts keeps both in step. */
import { sql } from "drizzle-orm";
import { index, integer, primaryKey, real, sqliteTable, text, uniqueIndex } from "drizzle-orm/sqlite-core";

export const activity = sqliteTable("activity", {
	id: integer().primaryKey({ autoIncrement: true }),
	userId: integer("user_id").notNull(),
	at: text().notNull(),
	items: text().notNull(),
},
(table) => [
	index("activity_user").on(table.userId, table.at),
]);

export const arcadeBest = sqliteTable("arcade_best", {
	userId: integer("user_id").notNull(),
	game: text().notNull(),
	chapter: text().notNull(),
	best: integer().notNull(),
	secs: integer(),
	week: text().notNull(),
	weekBest: integer("week_best").notNull(),
	weekSecs: integer("week_secs"),
	updated: text().notNull(),
},
(table) => [
	index("arcade_best_week").on(table.game, table.week),
	primaryKey({ columns: [table.userId, table.game, table.chapter], name: "arcade_best_user_id_game_chapter_pk"})
]);

export const arcadeDaily = sqliteTable("arcade_daily", {
	userId: integer("user_id").notNull(),
	day: text().notNull(),
	allowance: integer().notNull(),
	used: integer().default(0).notNull(),
	plan: text(),
	updated: text(),
},
(table) => [
	primaryKey({ columns: [table.userId, table.day], name: "arcade_daily_user_id_day_pk"})
]);

export const arcadeRuns = sqliteTable("arcade_runs", {
	id: text().primaryKey(),
	userId: integer("user_id").notNull(),
	game: text().notNull(),
	chapter: text().notNull(),
	day: text().notNull(),
	kind: text().notNull(),
	status: text().notNull(),
	created: text().notNull(),
	updated: text().notNull(),
	ver: integer().default(0),
	state: text(),
	idem: text().notNull(),
	srv: text(),
},
(table) => [
	index("arcade_runs_user").on(table.userId, table.game, table.chapter),
	uniqueIndex("arcade_runs_idem").on(table.userId, table.idem),
]);

export const arcadeTrial = sqliteTable("arcade_trial", {
	userId: integer("user_id").primaryKey(),
	game: text().notNull(),
	chapter: text().notNull(),
	started: text().notNull(),
	expires: text().notNull(),
});

export const assignments = sqliteTable("assignments", {
	id: integer().primaryKey({ autoIncrement: true }),
	level: text().notNull(),
	sort: integer().default(0),
	title: text().notNull(),
	task: text().notNull(),
	kind: text().default("both"),
	dueDays: integer("due_days").default(7),
	active: integer().default(1),
	week: integer(),
	skill: text(),
	model: text(),
	ref: text(),
	required: integer().default(1),
	src: text(),
},
(table) => [
	uniqueIndex("asg_plan").on(table.level, table.ref),
	index("asg_level").on(table.level, table.sort, table.id),
]);

export const audit = sqliteTable("audit", {
	id: integer().primaryKey({ autoIncrement: true }),
	created: text().notNull(),
	actor: text(),
	action: text().notNull(),
	target: text(),
	detail: text(),
});

export const availOff = sqliteTable("avail_off", {
	id: integer().primaryKey({ autoIncrement: true }),
	host: integer().notNull(),
	fromDay: text("from_day").notNull(),
	toDay: text("to_day").notNull(),
	at: text(),
	note: text(),
	created: text().notNull(),
},
(table) => [
	index("avail_off_host").on(table.host, table.toDay),
]);

export const availRules = sqliteTable("avail_rules", {
	id: integer().primaryKey({ autoIncrement: true }),
	host: integer().notNull(),
	dow: integer().notNull(),
	hm: text().notNull(),
	minutes: integer().default(45).notNull(),
	capacity: integer().default(1).notNull(),
	level: text(),
	title: text(),
	created: text().notNull(),
},
(table) => [
	index("avail_rules_host").on(table.host, table.dow),
]);

export const bookProgress = sqliteTable("book_progress", {
	licKey: text("lic_key").notNull(),
	band: integer().notNull(),
	data: text().notNull(),
	updated: integer().notNull(),
},
(table) => [
	primaryKey({ columns: [table.licKey, table.band], name: "book_progress_lic_key_band_pk"})
]);

export const bookSyncFail = sqliteTable("book_sync_fail", {
	userId: integer("user_id").primaryKey(),
	at: text().notNull(),
	error: text(),
});

export const bookings = sqliteTable("bookings", {
	id: integer().primaryKey({ autoIncrement: true }),
	slotId: integer("slot_id").notNull(),
	created: text().notNull(),
	name: text(),
	phone: text(),
	note: text(),
	status: text().default("booked"),
	userId: integer("user_id"),
	attended: integer().default(0),
},
(table) => [
	index("bookings_user").on(table.userId),
	index("bookings_slot").on(table.slotId),
]);

export const certificates = sqliteTable("certificates", {
	id: text().primaryKey(),
	userId: integer("user_id").notNull(),
	level: text().notNull(),
	name: text().notNull(),
	score: integer(),
	issued: text().notNull(),
	type: text().default("exam"),
	detail: text(),
	firstName: text("first_name"),
	lastName: text("last_name"),
	birthDate: text("birth_date"),
	birthPlace: text("birth_place"),
},
(table) => [
	index("cert_user").on(table.userId),
]);

export const coachChat = sqliteTable("coach_chat", {
	id: integer().primaryKey({ autoIncrement: true }),
	userId: integer("user_id").notNull(),
	at: text().notNull(),
	q: text().notNull(),
	a: text(),
},
(table) => [
	index("coach_chat_user").on(table.userId, table.at),
]);

export const courseCycles = sqliteTable("course_cycles", {
	id: integer().primaryKey({ autoIncrement: true }),
	userId: integer("user_id").notNull(),
	level: text().notNull(),
	since: text().notNull(),
	by: text(),
	licKey: text("lic_key"),
	data: text().notNull(),
},
(table) => [
	index("course_cycles_user").on(table.userId, table.level, table.since),
]);

export const courseOverride = sqliteTable("course_override", {
	userId: integer("user_id").notNull(),
	level: text().notNull(),
	upto: integer().notNull(),
	by: text(),
	at: text().notNull(),
	note: text(),
},
(table) => [
	primaryKey({ columns: [table.userId, table.level], name: "course_override_user_id_level_pk"})
]);

export const courseProgress = sqliteTable("course_progress", {
	userId: integer("user_id").notNull(),
	level: text().notNull(),
	k: text().notNull(),
	item: text().notNull(),
	best: integer().default(0).notNull(),
	tries: integer().default(0).notNull(),
	passed: text(),
	last: text(),
},
(table) => [
	primaryKey({ columns: [table.userId, table.level, table.k, table.item], name: "course_progress_user_id_level_k_item_pk"})
]);

export const courseTries = sqliteTable("course_tries", {
	id: integer().primaryKey({ autoIncrement: true }),
	userId: integer("user_id").notNull(),
	level: text().notNull(),
	k: text().notNull(),
	item: text().notNull(),
	created: text().notNull(),
	score: integer().notNull(),
},
(table) => [
	index("tries_time").on(table.userId, table.created),
	index("course_tries_user").on(table.userId, table.level, table.k, table.item, table.created),
]);

export const downloads = sqliteTable("downloads", {
	userId: integer("user_id").notNull(),
	fileId: integer("file_id").notNull(),
	n: integer().default(0),
	last: text(),
},
(table) => [
	primaryKey({ columns: [table.userId, table.fileId], name: "downloads_user_id_file_id_pk"})
]);

export const emailTokens = sqliteTable("email_tokens", {
	hash: text().primaryKey(),
	userId: integer("user_id").notNull(),
	kind: text().notNull(),
	email: text(),
	created: text().notNull(),
	expires: text().notNull(),
	used: text(),
},
(table) => [
	index("email_tokens_user").on(table.userId, table.kind),
]);

export const enrollments = sqliteTable("enrollments", {
	id: integer().primaryKey({ autoIncrement: true }),
	userId: integer("user_id").notNull(),
	created: text().notNull(),
	package: text(),
	levels: text().notNull(),
	currentLevel: text("current_level"),
	start: text().notNull(),
	end: text(),
	sessionsTotal: integer("sessions_total").default(12),
	status: text().default("active"),
},
(table) => [
	index("enr_user").on(table.userId),
]);

export const examAttempts = sqliteTable("exam_attempts", {
	id: integer().primaryKey({ autoIncrement: true }),
	userId: integer("user_id").notNull(),
	level: text().notNull(),
	started: text().notNull(),
	deadline: text().notNull(),
	submitted: text(),
	examId: integer("exam_id"),
},
(table) => [
	index("exam_attempts_open").on(table.userId, table.level, table.submitted),
]);

export const exams = sqliteTable("exams", {
	id: integer().primaryKey({ autoIncrement: true }),
	userId: integer("user_id").notNull(),
	level: text().notNull(),
	created: text().notNull(),
	score: integer(),
	detail: text(),
	passed: integer().default(0),
},
(table) => [
	index("exams_user").on(table.userId),
]);

export const familyAccounts = sqliteTable("family_accounts", {
	userId: integer("user_id").primaryKey(),
	kind: text().notNull(),
	login: text(),
	age: integer(),
	madeBy: integer("made_by"),
	created: text().notNull(),
});

export const familyCodes = sqliteTable("family_codes", {
	hash: text().primaryKey(),
	userId: integer("user_id").notNull(),
	exp: integer().notNull(),
});

export const familyLinks = sqliteTable("family_links", {
	parentId: integer("parent_id").notNull(),
	childId: integer("child_id").notNull(),
	created: text().notNull(),
},
(table) => [
	index("family_links_child").on(table.childId),
	primaryKey({ columns: [table.parentId, table.childId], name: "family_links_parent_id_child_id_pk"})
]);

export const familyOrders = sqliteTable("family_orders", {
	orderId: text("order_id").primaryKey(),
	parentId: integer("parent_id").notNull(),
});

export const files = sqliteTable("files", {
	id: integer().primaryKey({ autoIncrement: true }),
	created: text().notNull(),
	level: text().notNull(),
	title: text().notNull(),
	r2Key: text("r2_key").notNull(),
	size: integer(),
});

export const hits = sqliteTable("hits", {
	k: text().primaryKey(),
	n: integer().notNull(),
	exp: integer().notNull(),
});

export const l60Log = sqliteTable("l60_log", {
	id: integer().primaryKey({ autoIncrement: true }),
	userId: integer("user_id").notNull(),
	idem: text().notNull(),
	ep: text(),
	beat: text(),
	act: text(),
	delta: text(),
	at: text().notNull(),
},
(table) => [
	uniqueIndex("l60_log_idem").on(table.userId, table.idem),
]);

export const l60State = sqliteTable("l60_state", {
	userId: integer("user_id").primaryKey(),
	ver: integer().default(0).notNull(),
	state: text().notNull(),
	updated: text().notNull(),
});

export const leads = sqliteTable("leads", {
	id: integer().primaryKey({ autoIncrement: true }),
	created: text().notNull(),
	name: text(),
	phone: text(),
	email: text(),
	goal: text(),
	level: text(),
	scores: text(),
	detail: text(),
	writing: text(),
	speakingKey: text("speaking_key"),
	package: text(),
	status: text().default("new"),
	note: text().default(""),
	ai: text(),
	trialUntil: text("trial_until"),
	lang: text(),
	userId: integer("user_id"),
	review: text().default("pending"),
	final: text(),
	certId: text("cert_id"),
	reviewedAt: text("reviewed_at"),
	country: text(),
	city: text(),
},
(table) => [
	index("leads_user").on(table.userId),
	index("leads_phone").on(table.phone),
	index("leads_created").on(table.created),
]);

export const learnProgress = sqliteTable("learn_progress", {
	userId: integer("user_id").primaryKey(),
	data: text().notNull(),
	summary: text(),
	updated: integer().notNull(),
});

export const lifeLog = sqliteTable("life_log", {
	id: integer().primaryKey({ autoIncrement: true }),
	userId: integer("user_id").notNull(),
	idem: text().notNull(),
	ep: text(),
	beat: text(),
	act: text(),
	delta: text(),
	at: text().notNull(),
},
(table) => [
	uniqueIndex("life_log_idem").on(table.userId, table.idem),
]);

export const lifeState = sqliteTable("life_state", {
	userId: integer("user_id").primaryKey(),
	ver: integer().default(0).notNull(),
	state: text().notNull(),
	updated: text().notNull(),
});

export const liveRooms = sqliteTable("live_rooms", {
	slotId: integer("slot_id").primaryKey(),
	started: text(),
	reminded: text(),
	note: text(),
	recUrl: text("rec_url"),
});

export const liveVisits = sqliteTable("live_visits", {
	slotId: integer("slot_id").notNull(),
	userId: integer("user_id").notNull(),
	joined: text().notNull(),
},
(table) => [
	primaryKey({ columns: [table.slotId, table.userId], name: "live_visits_slot_id_user_id_pk"})
]);

export const magazineBank = sqliteTable("magazine_bank", {
	id: integer().primaryKey({ autoIncrement: true }),
	key: text().notNull(),
	lv: text().notNull(),
	cat: text(),
	data: text().notNull(),
	by: text().default("editor").notNull(),
	status: text().default("ready").notNull(),
	used: text(),
	created: text().notNull(),
});

export const magazineDays = sqliteTable("magazine_days", {
	day: text().primaryKey(),
	key: text().notNull(),
	created: text().notNull(),
});

export const magazineTopics = sqliteTable("magazine_topics", {
	key: text().primaryKey(),
	title: text().notNull(),
	ar: text(),
	cat: text(),
	img: text(),
	facts: text(),
	src: text(),
	status: text().default("writing").notNull(),
	tries: integer().default(0).notNull(),
	reason: text(),
	created: text().notNull(),
	updated: text(),
});

export const mailLog = sqliteTable("mail_log", {
	id: integer().primaryKey({ autoIncrement: true }),
	created: text().notNull(),
	toAddr: text("to_addr"),
	kind: text(),
	provider: text(),
	status: text(),
	error: text(),
	body: text(),
},
(table) => [
	index("mail_log_created").on(table.created),
]);

export const messages = sqliteTable("messages", {
	id: integer().primaryKey({ autoIncrement: true }),
	userId: integer("user_id").notNull(),
	created: text().notNull(),
	sender: text().notNull(),
	body: text().notNull(),
	seen: integer().default(0),
	re: integer(),
	go: text(),
	q: text(),
	audioKey: text("audio_key"),
	topic: text(),
	solved: text(),
	voiceGone: integer("voice_gone"),
},
(table) => [
	index("msg_user").on(table.userId),
	index("msg_unseen").on(table.userId),
	index("messages_voice").on(table.created),
]);

export const notices = sqliteTable("notices", {
	id: integer().primaryKey({ autoIncrement: true }),
	userId: integer("user_id").notNull(),
	created: text().notNull(),
	k: text().notNull(),
	ref: text(),
	d: text(),
	go: text(),
	seen: text(),
},
(table) => [
	index("notices_user").on(table.userId, table.id),
]);

export const officialResults = sqliteTable("official_results", {
	userId: integer("user_id").notNull(),
	level: text().notNull(),
	inst: text().notNull(),
	day: text().notNull(),
	score: integer(),
	passed: integer().notNull(),
	at: text().notNull(),
},
(table) => [
	primaryKey({ columns: [table.userId, table.level, table.day], name: "official_results_user_id_level_day_pk"})
]);

export const packages = sqliteTable("packages", {
	id: text().primaryKey(),
	sort: integer().default(0),
	name: text().notNull(),
	tagline: text().default(""),
	priceOld: integer("price_old").default(0),
	priceNew: integer("price_new").default(0),
	duration: text().default(""),
	features: text().default("[]"),
	highlight: integer().default(0),
	active: integer().default(1),
});

export const packages2 = sqliteTable("packages2", {
	id: text().primaryKey(),
	sort: integer().default(0),
	data: text().notNull(),
	active: integer().default(1),
});

export const parentLinks = sqliteTable("parent_links", {
	userId: integer("user_id").primaryKey(),
	hash: text().notNull(),
	created: text().notNull(),
});

export const parentMail = sqliteTable("parent_mail", {
	userId: integer("user_id").primaryKey(),
	mail: text().notNull(),
	lang: text().notNull(),
	ok: integer().default(0).notNull(),
	sent: text(),
	created: text().notNull(),
},
(table) => [
	index("parent_mail_due").on(table.sent).where(sql`ok = 1`),
]);

export const parentNotes = sqliteTable("parent_notes", {
	userId: integer("user_id").primaryKey(),
	note: text().notNull(),
	at: text().notNull(),
});

export const pdfGrants = sqliteTable("pdf_grants", {
	userId: integer("user_id").notNull(),
	band: integer().notNull(),
	orderId: text("order_id"),
	created: text().notNull(),
	downloads: integer().default(0),
	lastDl: text("last_dl"),
},
(table) => [
	primaryKey({ columns: [table.userId, table.band], name: "pdf_grants_user_id_band_pk"})
]);

export const placementRuns = sqliteTable("placement_runs", {
	id: integer().primaryKey({ autoIncrement: true }),
	at: text().notNull(),
	sid: text().notNull(),
	level: text(),
	label: text(),
	scores: text(),
	goal: text(),
	lang: text(),
	country: text(),
	mobile: integer().default(0).notNull(),
	minutes: integer(),
	userId: integer("user_id"),
	leadId: integer("lead_id"),
},
(table) => [
	index("placement_runs_at").on(table.at),
]);

export const points = sqliteTable("points", {
	id: integer().primaryKey({ autoIncrement: true }),
	userId: integer("user_id").notNull(),
	created: text().notNull(),
	pts: integer().notNull(),
	reason: text(),
},
(table) => [
	index("pts_user").on(table.userId),
	index("pts_created").on(table.created),
]);

export const questions = sqliteTable("questions", {
	id: integer().primaryKey({ autoIncrement: true }),
	created: text().notNull(),
	name: text(),
	phone: text(),
	topic: text(),
	message: text(),
	status: text().default("new"),
	answer: text().default(""),
});

export const readingArticles = sqliteTable("reading_articles", {
	id: integer().primaryKey({ autoIncrement: true }),
	lv: text().notNull(),
	cat: text(),
	title: text().notNull(),
	summary: text(),
	paras: text().notNull(),
	words: text(),
	quiz: text(),
	src: text(),
	img: text(),
	alt: text(),
	minutes: integer(),
	status: text().default("draft").notNull(),
	publishedAt: text("published_at"),
	created: text().notNull(),
	updated: text(),
	by: text(),
	checks: text(),
	topic: text(),
	pack: text(),
},
(table) => [
	index("reading_topic").on(table.topic),
	index("reading_live").on(table.status, table.publishedAt),
]);

export const readingBriefs = sqliteTable("reading_briefs", {
	id: integer().primaryKey({ autoIncrement: true }),
	created: text().notNull(),
	topic: text().notNull(),
	cat: text(),
	lv: text(),
	facts: text().notNull(),
	src: text(),
	status: text().default("new").notNull(),
	reason: text(),
	articleId: integer("article_id"),
},
(table) => [
	index("reading_briefs_new").on(table.status, table.id),
]);

export const readingProgress = sqliteTable("reading_progress", {
	userId: integer("user_id").notNull(),
	articleId: integer("article_id").notNull(),
	opened: text(),
	done: text(),
	best: integer(),
	tries: integer().default(0).notNull(),
},
(table) => [
	index("reading_progress_opened").on(table.opened),
	primaryKey({ columns: [table.userId, table.articleId], name: "reading_progress_user_id_article_id_pk"})
]);

export const readingRuns = sqliteTable("reading_runs", {
	day: text().primaryKey(),
	started: text().notNull(),
	finished: text(),
	state: text(),
});

export const reports = sqliteTable("reports", {
	id: integer().primaryKey({ autoIncrement: true }),
	userId: integer("user_id").notNull(),
	kind: text().notNull(),
	ref: text(),
	note: text(),
	created: text().notNull(),
	status: text().default("open").notNull(),
},
(table) => [
	index("reports_open").on(table.status, table.id),
]);

export const serviceState = sqliteTable("service_state", {
	k: text().primaryKey(),
	v: text(),
	at: text(),
});

export const sessionLog = sqliteTable("session_log", {
	id: integer().primaryKey({ autoIncrement: true }),
	userId: integer("user_id").notNull(),
	at: text().notNull(),
	byId: integer("by_id"),
	byName: text("by_name"),
	vol: text(),
	n: integer(),
	slotId: integer("slot_id"),
	note: text(),
},
(table) => [
	index("session_log_user").on(table.userId, table.id),
]);

export const settings = sqliteTable("settings", {
	key: text().primaryKey(),
	value: text().notNull(),
});

export const shopOrders = sqliteTable("shop_orders", {
	id: text().primaryKey(),
	created: text().notNull(),
	userId: integer("user_id").notNull(),
	name: text(),
	phone: text(),
	email: text(),
	items: text().notNull(),
	bands: text().notNull(),
	total: integer().notNull(),
	currency: text(),
	method: text(),
	status: text().default("awaiting_payment").notNull(),
	receiptKey: text("receipt_key"),
	payerRef: text("payer_ref"),
	paidAt: text("paid_at"),
	note: text(),
	adminNote: text("admin_note"),
	decidedAt: text("decided_at"),
	decidedBy: text("decided_by"),
},
(table) => [
	index("shop_orders_user").on(table.userId),
	index("shop_orders_status").on(table.status),
]);

export const slots = sqliteTable("slots", {
	id: integer().primaryKey({ autoIncrement: true }),
	startsAt: text("starts_at").notNull(),
	minutes: integer().default(20),
	kind: text().default("consult"),
	capacity: integer().default(1),
	booked: integer().default(0),
	level: text(),
	title: text(),
	link: text(),
	week: integer(),
	host: integer(),
	ruleId: integer("rule_id"),
	onlyUser: integer("only_user"),
	own: integer(),
},
(table) => [
	index("slots_start").on(table.startsAt),
	index("slots_host").on(table.host, table.startsAt),
]);

export const stepOk = sqliteTable("step_ok", {
	userId: integer("user_id").notNull(),
	v: text().notNull(),
	q: text().notNull(),
	n: integer(),
	byId: integer("by_id"),
	byName: text("by_name"),
	at: text().notNull(),
},
(table) => [
	primaryKey({ columns: [table.userId, table.v, table.q], name: "step_ok_user_id_v_q_pk"})
]);

export const studentTasks = sqliteTable("student_tasks", {
	id: integer().primaryKey({ autoIncrement: true }),
	userId: integer("user_id").notNull(),
	created: text().notNull(),
	byId: integer("by_id"),
	byName: text("by_name"),
	title: text().notNull(),
	note: text(),
	go: text(),
	due: text(),
	done: text(),
	answer: text(),
	ok: text(),
},
(table) => [
	index("student_tasks_user").on(table.userId, table.id),
]);

export const studentWork = sqliteTable("student_work", {
	id: integer().primaryKey({ autoIncrement: true }),
	userId: integer("user_id").notNull(),
	at: text().notNull(),
	k: text().notNull(),
	lv: text(),
	item: text(),
	score: integer(),
	data: text().notNull(),
},
(table) => [
	index("student_work_user").on(table.userId, table.at),
]);

export const submissions = sqliteTable("submissions", {
	id: integer().primaryKey({ autoIncrement: true }),
	userId: integer("user_id").notNull(),
	assignmentId: integer("assignment_id").notNull(),
	created: text().notNull(),
	text: text(),
	audioKey: text("audio_key"),
	ai: text(),
	late: integer().default(0),
	grade: integer(),
	feedback: text(),
	status: text().default("submitted"),
	reviewed: text(),
	requestId: text("request_id"),
	requestHash: text("request_hash"),
	award: integer().default(0).notNull(),
},
(table) => [
	uniqueIndex("submission_request").on(table.userId, table.requestId),
	index("sub_user").on(table.userId),
	index("sub_time").on(table.userId, table.created),
	index("sub_status").on(table.status),
	index("sub_audio_key").on(table.audioKey),
]);

export const userVocab = sqliteTable("user_vocab", {
	id: integer().primaryKey({ autoIncrement: true }),
	userId: integer("user_id").notNull(),
	lemma: text().notNull(),
	info: text(),
	sentence: text(),
	articleId: integer("article_id"),
	created: text().notNull(),
	box: integer().default(0).notNull(),
	due: text(),
},
(table) => [
	index("user_vocab_due").on(table.userId, table.due),
]);

export const users = sqliteTable("users", {
	id: integer().primaryKey({ autoIncrement: true }),
	created: text().notNull(),
	role: text().default("student").notNull(),
	name: text().notNull(),
	phone: text(),
	email: text(),
	pass: text(),
	googleSub: text("google_sub"),
	lang: text().default("ar"),
	status: text().default("pending"),
	trainerId: integer("trainer_id"),
	licKey: text("lic_key"),
	note: text().default(""),
	lastSeen: text("last_seen"),
	firstName: text("first_name"),
	lastName: text("last_name"),
	birthDate: text("birth_date"),
	birthPlace: text("birth_place"),
	country: text(),
	city: text(),
	emailVerified: integer("email_verified").default(0),
	pwChanged: text("pw_changed"),
	isTest: integer("is_test").default(0),
	signedOut: text("signed_out"),
},
(table) => [
	index("users_trainer").on(table.trainerId),
	index("users_role").on(table.role, table.status),
	index("users_phone_lookup").on(table.phone),
	uniqueIndex("users_phone").on(table.phone),
	index("users_google_sub").on(table.googleSub),
	index("users_email_lookup").on(table.email),
	uniqueIndex("users_email").on(table.email),
]);

export const workNotes = sqliteTable("work_notes", {
	id: integer().primaryKey({ autoIncrement: true }),
	userId: integer("user_id").notNull(),
	created: text().notNull(),
	byId: integer("by_id"),
	byRole: text("by_role"),
	src: text().notNull(),
	srcId: text("src_id").notNull(),
	part: text().notNull(),
	a: real(),
	b: real(),
	quote: text(),
	fix: text(),
	body: text(),
	audioKey: text("audio_key"),
	title: text(),
	seen: text(),
	done: text(),
},
(table) => [
	index("work_notes_user").on(table.userId, table.src, table.srcId),
]);

export const xpEvents = sqliteTable("xp_events", {
	userId: integer("user_id").notNull(),
	ev: text().notNull(),
	pts: integer().notNull(),
	created: text().notNull(),
},
(table) => [
	primaryKey({ columns: [table.userId, table.ev], name: "xp_events_user_id_ev_pk"})
]);

