export type User = {
  id: string
  email: string
  email_verified_at: number
  bio: string | null
  birthdate: string | null
  gender: string | null
  nickname: string
  picture: string
  signup_methods: string
  creator: {
    id: number
    name: string | null
    pen_name: string
    avatar_url: string
    bio: string
  }
  levels: Array<{
    xp: number
    level: number
  }>
  user_quests_aggregate: {
    aggregate: {
      count: number
    }
  }
  user_quests: Array<{
    created_at: string
    status: string
    quest: {
      id: number
      name: string | null
      quests_i18n: Array<{
        id: number
        quest_id: number
        language_id: number
        data: {
          name: string
          description: string
        }
        i18n_language: {
          id: number
          description: string
          icon: string | null
          is_main: boolean
          symbol: string
        }
      }>
      reward: {
        xp: number
        slots?: number
      }
    }
  }>
  authorizer_users_discord_accounts: Array<any>
  authorizer_users_twitter_accounts: Array<{
    twitter_id: string
  }>
}
