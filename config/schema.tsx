import {
  integer,
  json,
  pgTable,
  timestamp,
  varchar,
  text
} from "drizzle-orm/pg-core";


export const usersTable = pgTable("users", {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),

  name: varchar({ length: 255 }).notNull(),
  email: varchar({ length: 255 }).notNull().unique(),

  points: integer().default(0),
  subscription: varchar({ length: 100 }),

  createdAt: timestamp("created_at").defaultNow().notNull(),

  updatedAt: timestamp("updated_at")
    .defaultNow()
    .$onUpdate(() => new Date())
    .notNull()
});



export const coursesTable = pgTable("courses", {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),

  title: varchar({ length: 255 }).notNull(),
  desc: text().notNull(),
  bannerImage: varchar("banner_image", { length: 500 }),

  level: varchar({ length: 50 }),
  tags: varchar({ length: 255 }),
  editorType: varchar("editor_type", { length: 100 }),

  createdAt: timestamp("created_at").defaultNow().notNull()
});



export const chaptersTable = pgTable("chapters", {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),

  courseId: integer("course_id")
    .notNull()
    .references(() => coursesTable.id, { onDelete: "cascade" }),

  title: varchar({ length: 255 }).notNull(),
  desc: text(),

  createdAt: timestamp("created_at").defaultNow().notNull()
});


export const lessonsTable = pgTable("lessons", {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),

  chapterId: integer("chapter_id")
    .notNull()
    .references(() => chaptersTable.id, { onDelete: "cascade" }),

  title: varchar({ length: 255 }).notNull(),
  desc: text(),

  slug: varchar({ length: 255 }).notNull().unique(),

  task: text(),
  hint: text(),

  starterCode: json("starter_code").notNull(),

  regex: varchar({ length: 255 }),
  output: text(),

  xp: integer().default(0),
  editorType: varchar("editor_type", { length: 100 }),

  createdAt: timestamp("created_at").defaultNow().notNull()
});


export const enrollmentsTable = pgTable("enrollments", {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),

  userId: integer("user_id")
    .notNull()
    .references(() => usersTable.id, { onDelete: "cascade" }),

  emailUser: varchar({ length: 255 }).notNull()
    .references(() => usersTable.email, { onDelete: "cascade" }),

  courseId: integer("course_id")
    .notNull()
    .references(() => coursesTable.id, { onDelete: "cascade" }),

  xpEarned: integer("xp_earned").default(0),

  createdAt: timestamp("created_at").defaultNow().notNull()
});

export const userProgressTable = pgTable("user_progress", {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),

  userId: integer("user_id")
    .notNull()
    .references(() => usersTable.id, { onDelete: "cascade" }),

  emailUser: varchar({ length: 255 }).notNull()
    .references(() => usersTable.email, { onDelete: "cascade" }),

  // courseId: integer("course_id")
  //   .notNull()
  //   .references(() => coursesTable.id, { onDelete: "cascade" }),

  // chapterId: integer("chapter_id")
  //   .notNull()
  //   .references(() => chaptersTable.id, { onDelete: "cascade" }),

  lessonId: integer("lesson_id")
    .notNull()
    .references(() => lessonsTable.id, { onDelete: "cascade" }),

  createdAt: timestamp("created_at").defaultNow().notNull()
});
