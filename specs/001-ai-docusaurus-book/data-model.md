# Data Model: AI/Spec-Driven Docusaurus Book

## 1. User
Represents a user of the system.

- **`user_id`**: `UUID` (Primary Key)
- **`email`**: `String` (Unique, Indexed)
- **`password_hash`**: `String`
- **`created_at`**: `Timestamp`
- **`updated_at`**: `Timestamp`

**Relationships**:
- Has one `Profile`
- Has one `Preferences`

## 2. Profile
Represents a user's background information.

- **`profile_id`**: `UUID` (Primary Key)
- **`user_id`**: `UUID` (Foreign Key to `User`, Unique)
- **`software_background`**: `String` (e.g., "beginner", "intermediate", "expert")
- **`hardware_background`**: `String` (e.g., "none", "some", "expert")
- **`created_at`**: `Timestamp`
- **`updated_at`**: `Timestamp`

## 3. Preferences
Represents a user's content preferences.

- **`preference_id`**: `UUID` (Primary Key)
- **`user_id`**: `UUID` (Foreign Key to `User`, Unique)
- **`preferred_language`**: `String` (e.g., "en", "ur")
- **`created_at`**: `Timestamp`
- **`updated_at`**: `Timestamp`

## 4. Chapter
Represents a chapter in the book.

- **`chapter_id`**: `UUID` (Primary Key)
- **`book_id`**: `UUID` (Foreign Key to `Book`)
- **`title`**: `String`
- **`content_english`**: `Text`
- **`content_urdu`**: `Text` (Can be null)
- **`created_at`**: `Timestamp`
- **`updated_at`**: `Timestamp`

## 5. Book
Represents the entire book.

- **`book_id`**: `UUID` (Primary Key)
- **`title`**: `String`
- **`created_at`**: `Timestamp`
- **`updated_at`**: `Timestamp`

**Relationships**:
- Has many `Chapter`s
