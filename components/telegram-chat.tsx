"use client"

import type React from "react"

import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import {
  Send,
  Bot,
  User,
  Settings,
  Search,
  Phone,
  MoreVertical,
  AlertCircle,
  Plus,
  Archive,
  Pin,
  Trash2,
  Copy,
  Reply,
  Forward,
} from "lucide-react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

interface Message {
  id: string
  text: string
  sender: "user" | "bot" | "contact"
  timestamp: Date
  chatId: string
  messageId?: number
  replyTo?: string
  forwarded?: boolean
  edited?: boolean
}

interface Chat {
  id: string
  name: string
  lastMessage: string
  timestamp: string
  avatar: string
  unread: number
  isBot: boolean
  isPinned: boolean
  isArchived: boolean
  chatType: "private" | "group" | "channel"
  members?: number
}

interface BotInfo {
  id: number
  is_bot: boolean
  first_name: string
  username: string
  can_join_groups: boolean
  can_read_all_group_messages: boolean
  supports_inline_queries: boolean
}

interface Contact {
  id: string
  name: string
  username?: string
  avatar: string
  lastSeen: string
  isOnline: boolean
}

export function TelegramChat() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [botToken, setBotToken] = useState("")
  const [botInfo, setBotInfo] = useState<BotInfo | null>(null)
  const [messages, setMessages] = useState<Message[]>([])
  const [newMessage, setNewMessage] = useState("")
  const [selectedChat, setSelectedChat] = useState<string>("bot-chat")
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")
  const [updateId, setUpdateId] = useState(0)
  const [isTyping, setIsTyping] = useState(false)
  const [replyingTo, setReplyingTo] = useState<string | null>(null)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const [chats, setChats] = useState<Chat[]>([])
  const [contacts, setContacts] = useState<Contact[]>([
    {
      id: "contact-1",
      name: "John Doe",
      username: "johndoe",
      avatar: "/diverse-group.png",
      lastSeen: "2 menit yang lalu",
      isOnline: true,
    },
    {
      id: "contact-2",
      name: "Sarah Wilson",
      username: "sarahw",
      avatar: "/diverse-woman-portrait.png",
      lastSeen: "1 jam yang lalu",
      isOnline: false,
    },
  ])
  const [searchQuery, setSearchQuery] = useState("")
  const [showArchived, setShowArchived] = useState(false)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const filteredChats = chats
    .filter((chat) => {
      const matchesSearch =
        chat.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        chat.lastMessage.toLowerCase().includes(searchQuery.toLowerCase())
      const matchesArchive = showArchived ? chat.isArchived : !chat.isArchived
      return matchesSearch && matchesArchive
    })
    .sort((a, b) => {
      if (a.isPinned && !b.isPinned) return -1
      if (!a.isPinned && b.isPinned) return 1
      return new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
    })

  const currentChatMessages = messages.filter((msg) => msg.chatId === selectedChat)

  const validateBotToken = async (token: string): Promise<BotInfo | null> => {
    try {
      const response = await fetch(`/api/telegram/getMe`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ token }),
      })

      if (!response.ok) {
        throw new Error("Invalid bot token")
      }

      const data = await response.json()
      return data.result
    } catch (error) {
      console.error("Bot validation error:", error)
      return null
    }
  }

  const handleLogin = async () => {
    if (!botToken.trim()) return

    setIsLoading(true)
    setError("")

    try {
      const info = await validateBotToken(botToken)
      if (info) {
        setBotInfo(info)
        setIsLoggedIn(true)

        const initialChats: Chat[] = [
          {
            id: "bot-chat",
            name: info.first_name,
            lastMessage: "Bot berhasil terhubung",
            timestamp: new Date().toISOString(),
            avatar: "/telegram-bot.jpg",
            unread: 0,
            isBot: true,
            isPinned: true,
            isArchived: false,
            chatType: "private",
          },
          {
            id: "contact-1",
            name: "John Doe",
            lastMessage: "Halo, apa kabar?",
            timestamp: new Date(Date.now() - 300000).toISOString(),
            avatar: "/diverse-group.png",
            unread: 2,
            isBot: false,
            isPinned: false,
            isArchived: false,
            chatType: "private",
          },
          {
            id: "group-1",
            name: "Tim Developer",
            lastMessage: "Meeting besok jam 9 pagi",
            timestamp: new Date(Date.now() - 600000).toISOString(),
            avatar: "/diverse-professional-team.png",
            unread: 5,
            isBot: false,
            isPinned: false,
            isArchived: false,
            chatType: "group",
            members: 12,
          },
          {
            id: "channel-1",
            name: "Tech News Indonesia",
            lastMessage: "Update terbaru tentang AI",
            timestamp: new Date(Date.now() - 900000).toISOString(),
            avatar: "/news-collage.png",
            unread: 0,
            isBot: false,
            isPinned: false,
            isArchived: false,
            chatType: "channel",
            members: 1250,
          },
        ]

        setChats(initialChats)

        const initialMessages: Message[] = [
          {
            id: "1",
            text: `Halo! Saya ${info.first_name} (@${info.username}). Bot berhasil terhubung dan siap menerima pesan.`,
            sender: "bot",
            timestamp: new Date(),
            chatId: "bot-chat",
          },
          {
            id: "2",
            text: "Halo, apa kabar?",
            sender: "contact",
            timestamp: new Date(Date.now() - 300000),
            chatId: "contact-1",
          },
          {
            id: "3",
            text: "Baik, terima kasih! Sedang sibuk project baru",
            sender: "user",
            timestamp: new Date(Date.now() - 240000),
            chatId: "contact-1",
          },
        ]

        setMessages(initialMessages)
        startPolling()
      } else {
        setError("Token bot tidak valid. Pastikan token benar dan bot aktif.")
      }
    } catch (err) {
      setError("Gagal menghubungkan ke bot. Periksa koneksi internet dan token.")
    } finally {
      setIsLoading(false)
    }
  }

  const handleSendMessage = async () => {
    if (!newMessage.trim()) return

    const userMessage: Message = {
      id: Date.now().toString(),
      text: newMessage,
      sender: "user",
      timestamp: new Date(),
      chatId: selectedChat,
      replyTo: replyingTo || undefined,
    }

    setMessages((prev) => [...prev, userMessage])

    setChats((prev) =>
      prev.map((chat) =>
        chat.id === selectedChat ? { ...chat, lastMessage: newMessage, timestamp: new Date().toISOString() } : chat,
      ),
    )

    const messageText = newMessage
    setNewMessage("")
    setReplyingTo(null)

    if (selectedChat === "bot-chat" && botToken) {
      try {
        setIsTyping(true)
        const response = await fetch(`/api/telegram/sendMessage`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            token: botToken,
            chat_id: botInfo?.id,
            text: messageText,
          }),
        })

        if (!response.ok) {
          throw new Error("Failed to send message")
        }
      } catch (error) {
        console.error("Send message error:", error)
        const errorMessage: Message = {
          id: (Date.now() + 1).toString(),
          text: "❌ Gagal mengirim pesan. Periksa koneksi atau token bot.",
          sender: "bot",
          timestamp: new Date(),
          chatId: selectedChat,
        }
        setMessages((prev) => [...prev, errorMessage])
      } finally {
        setIsTyping(false)
      }
    } else {
      setTimeout(
        () => {
          const responses = [
            "Terima kasih atas pesannya!",
            "Baik, saya mengerti",
            "Oke, akan saya proses",
            "Siap, ditunggu ya",
            "Noted, terima kasih",
          ]
          const randomResponse = responses[Math.floor(Math.random() * responses.length)]

          const botResponse: Message = {
            id: (Date.now() + 1).toString(),
            text: randomResponse,
            sender: selectedChat.includes("contact") ? "contact" : "bot",
            timestamp: new Date(),
            chatId: selectedChat,
          }
          setMessages((prev) => [...prev, botResponse])

          setChats((prev) =>
            prev.map((chat) =>
              chat.id === selectedChat
                ? { ...chat, lastMessage: randomResponse, timestamp: new Date().toISOString() }
                : chat,
            ),
          )
        },
        1000 + Math.random() * 2000,
      )
    }
  }

  const startPolling = () => {
    const poll = async () => {
      try {
        const response = await fetch(`/api/telegram/getUpdates`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            token: botToken,
            offset: updateId + 1,
            timeout: 10,
          }),
        })

        if (response.ok) {
          const data = await response.json()
          if (data.result && data.result.length > 0) {
            data.result.forEach((update: any) => {
              if (update.message && update.message.text) {
                const botMessage: Message = {
                  id: update.message.message_id.toString(),
                  text: update.message.text,
                  sender: "bot",
                  timestamp: new Date(update.message.date * 1000),
                  chatId: "bot-chat",
                  messageId: update.message.message_id,
                }
                setMessages((prev) => [...prev, botMessage])
                setUpdateId(update.update_id)

                setChats((prev) =>
                  prev.map((chat) =>
                    chat.id === "bot-chat"
                      ? { ...chat, lastMessage: update.message.text, timestamp: new Date().toISOString() }
                      : chat,
                  ),
                )
              }
            })
          }
        }
      } catch (error) {
        console.error("Polling error:", error)
      }
    }

    const interval = setInterval(poll, 2000)
    return () => clearInterval(interval)
  }

  const handlePinChat = (chatId: string) => {
    setChats((prev) => prev.map((chat) => (chat.id === chatId ? { ...chat, isPinned: !chat.isPinned } : chat)))
  }

  const handleArchiveChat = (chatId: string) => {
    setChats((prev) => prev.map((chat) => (chat.id === chatId ? { ...chat, isArchived: !chat.isArchived } : chat)))
  }

  const handleDeleteChat = (chatId: string) => {
    setChats((prev) => prev.filter((chat) => chat.id !== chatId))
    setMessages((prev) => prev.filter((msg) => msg.chatId !== chatId))
    if (selectedChat === chatId) {
      setSelectedChat(chats[0]?.id || "")
    }
  }

  const handleReplyToMessage = (messageId: string) => {
    setReplyingTo(messageId)
  }

  const handleCopyMessage = (text: string) => {
    navigator.clipboard.writeText(text)
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      handleSendMessage()
    }
  }

  const getCurrentChat = () => {
    return chats.find((chat) => chat.id === selectedChat)
  }

  const getReplyMessage = (replyId: string) => {
    return messages.find((msg) => msg.id === replyId)
  }

  if (!isLoggedIn) {
    return (
      <div className="h-screen flex items-center justify-center bg-background">
        <Card className="w-full max-w-md p-6 bg-card border-border">
          <div className="text-center mb-6">
            <Bot className="h-12 w-12 text-primary mx-auto mb-4" />
            <h1 className="text-2xl font-bold text-foreground mb-2">Telegram Web UI</h1>
            <p className="text-muted-foreground">Masukkan token bot Telegram Anda untuk mulai chatting</p>
          </div>

          <div className="space-y-4">
            <Input
              type="password"
              placeholder="Masukkan Bot Token (contoh: 123456:ABC-DEF1234ghIkl-zyx57W2v1u123ew11)"
              value={botToken}
              onChange={(e) => setBotToken(e.target.value)}
              className="bg-input border-border text-foreground"
              onKeyPress={(e) => e.key === "Enter" && handleLogin()}
            />
            <Button
              onClick={handleLogin}
              className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
              disabled={!botToken.trim() || isLoading}
            >
              {isLoading ? "Menghubungkan..." : "Login ke Bot"}
            </Button>
          </div>

          {error && (
            <div className="mt-4 p-3 bg-destructive/10 border border-destructive/20 rounded-lg flex items-center space-x-2">
              <AlertCircle className="h-4 w-4 text-destructive" />
              <p className="text-sm text-destructive">{error}</p>
            </div>
          )}

          <div className="mt-6 p-4 bg-secondary rounded-lg">
            <p className="text-sm text-secondary-foreground">
              <strong>Cara mendapatkan Bot Token:</strong>
              <br />
              1. Chat dengan @BotFather di Telegram
              <br />
              2. Ketik /newbot dan ikuti instruksi
              <br />
              3. Copy token yang diberikan
            </p>
          </div>
        </Card>
      </div>
    )
  }

  const currentChat = getCurrentChat()

  return (
    <div className="h-screen flex bg-background">
      {/* Sidebar */}
      <div className="w-80 bg-sidebar border-r border-sidebar-border flex flex-col">
        {/* Header */}
        <div className="p-4 border-b border-sidebar-border">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-sidebar-foreground">Telegram Web</h2>
            <div className="flex items-center space-x-2">
              <Button
                variant="ghost"
                size="sm"
                className="text-sidebar-foreground"
                onClick={() => setShowArchived(!showArchived)}
              >
                <Archive className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="sm" className="text-sidebar-foreground">
                <Settings className="h-4 w-4" />
              </Button>
            </div>
          </div>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Cari chat..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 bg-sidebar-accent border-sidebar-border text-sidebar-foreground"
            />
          </div>
        </div>

        {/* Chat List */}
        <div className="flex-1 overflow-y-auto">
          {showArchived && (
            <div className="p-2 text-center text-sm text-muted-foreground border-b border-sidebar-border">
              Chat Terarsip
            </div>
          )}
          {filteredChats.map((chat) => (
            <div
              key={chat.id}
              onClick={() => setSelectedChat(chat.id)}
              className={`group relative p-4 border-b border-sidebar-border cursor-pointer hover:bg-sidebar-accent transition-colors ${
                selectedChat === chat.id ? "bg-sidebar-accent" : ""
              }`}
            >
              <div className="flex items-center space-x-3">
                <div className="relative">
                  <Avatar className="h-12 w-12">
                    <AvatarImage src={chat.avatar || "/placeholder.svg"} />
                    <AvatarFallback className="bg-primary text-primary-foreground">
                      {chat.isBot ? <Bot className="h-6 w-6" /> : <User className="h-6 w-6" />}
                    </AvatarFallback>
                  </Avatar>
                  {chat.isPinned && <Pin className="absolute -top-1 -right-1 h-3 w-3 text-primary" />}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <h3 className="font-medium text-sidebar-foreground truncate">{chat.name}</h3>
                      {chat.chatType === "group" && (
                        <span className="text-xs text-muted-foreground">({chat.members})</span>
                      )}
                    </div>
                    <span className="text-xs text-muted-foreground">
                      {new Date(chat.timestamp).toLocaleTimeString("id-ID", {
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground truncate">{chat.lastMessage}</p>
                </div>
                <div className="flex flex-col items-end space-y-1">
                  {chat.unread > 0 && (
                    <Badge className="bg-primary text-primary-foreground text-xs">{chat.unread}</Badge>
                  )}
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="opacity-0 group-hover:opacity-100 transition-opacity h-6 w-6 p-0"
                      >
                        <MoreVertical className="h-3 w-3" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem onClick={() => handlePinChat(chat.id)}>
                        <Pin className="h-4 w-4 mr-2" />
                        {chat.isPinned ? "Unpin" : "Pin"} Chat
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => handleArchiveChat(chat.id)}>
                        <Archive className="h-4 w-4 mr-2" />
                        {chat.isArchived ? "Unarchive" : "Archive"} Chat
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => handleDeleteChat(chat.id)} className="text-destructive">
                        <Trash2 className="h-4 w-4 mr-2" />
                        Delete Chat
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col">
        {/* Chat Header */}
        <div className="p-4 border-b border-border bg-card">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Avatar className="h-10 w-10">
                <AvatarImage src={currentChat?.avatar || "/placeholder.svg"} />
                <AvatarFallback className="bg-primary text-primary-foreground">
                  {currentChat?.isBot ? <Bot className="h-5 w-5" /> : <User className="h-5 w-5" />}
                </AvatarFallback>
              </Avatar>
              <div>
                <h3 className="font-medium text-card-foreground">{currentChat?.name || "Select a chat"}</h3>
                <p className="text-sm text-muted-foreground">
                  {currentChat?.isBot
                    ? `@${botInfo?.username || "bot"} • Online`
                    : currentChat?.chatType === "group"
                      ? `${currentChat.members} members`
                      : "last seen recently"}
                  {isTyping && " • typing..."}
                </p>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <Button variant="ghost" size="sm" className="text-muted-foreground">
                <Phone className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="sm" className="text-muted-foreground">
                <Search className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="sm" className="text-muted-foreground">
                <MoreVertical className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {currentChatMessages.map((message) => {
            const replyMessage = message.replyTo ? getReplyMessage(message.replyTo) : null
            return (
              <div
                key={message.id}
                className={`flex ${message.sender === "user" ? "justify-end" : "justify-start"} message-enter group`}
              >
                <div className="relative max-w-xs lg:max-w-md">
                  {replyMessage && (
                    <div className="mb-1 p-2 bg-muted rounded-t-lg border-l-2 border-primary">
                      <p className="text-xs text-muted-foreground">
                        Replying to {replyMessage.sender === "user" ? "You" : currentChat?.name}
                      </p>
                      <p className="text-sm truncate">{replyMessage.text}</p>
                    </div>
                  )}
                  <div
                    className={`px-4 py-2 rounded-lg ${replyMessage ? "rounded-t-none" : ""} ${
                      message.sender === "user"
                        ? "bg-primary text-primary-foreground"
                        : "bg-card text-card-foreground border border-border"
                    }`}
                  >
                    <p className="text-sm">{message.text}</p>
                    <div className="flex items-center justify-between mt-1">
                      <p
                        className={`text-xs ${
                          message.sender === "user" ? "text-primary-foreground/70" : "text-muted-foreground"
                        }`}
                      >
                        {message.timestamp.toLocaleTimeString("id-ID", {
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                        {message.edited && " (edited)"}
                      </p>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button
                            variant="ghost"
                            size="sm"
                            className="opacity-0 group-hover:opacity-100 transition-opacity h-6 w-6 p-0 ml-2"
                          >
                            <MoreVertical className="h-3 w-3" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem onClick={() => handleReplyToMessage(message.id)}>
                            <Reply className="h-4 w-4 mr-2" />
                            Reply
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => handleCopyMessage(message.text)}>
                            <Copy className="h-4 w-4 mr-2" />
                            Copy
                          </DropdownMenuItem>
                          <DropdownMenuItem>
                            <Forward className="h-4 w-4 mr-2" />
                            Forward
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
          <div ref={messagesEndRef} />
        </div>

        {/* Reply Preview */}
        {replyingTo && (
          <div className="px-4 py-2 bg-muted border-t border-border">
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <p className="text-xs text-muted-foreground">
                  Replying to {getReplyMessage(replyingTo)?.sender === "user" ? "yourself" : currentChat?.name}
                </p>
                <p className="text-sm truncate">{getReplyMessage(replyingTo)?.text}</p>
              </div>
              <Button variant="ghost" size="sm" onClick={() => setReplyingTo(null)} className="h-6 w-6 p-0">
                ×
              </Button>
            </div>
          </div>
        )}

        {/* Message Input */}
        <div className="p-4 border-t border-border bg-card">
          <div className="flex items-center space-x-2">
            <Button variant="ghost" size="sm" className="text-muted-foreground">
              <Plus className="h-4 w-4" />
            </Button>
            <Input
              placeholder="Ketik pesan..."
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              onKeyPress={handleKeyPress}
              className="flex-1 bg-input border-border text-foreground"
            />
            <Button
              onClick={handleSendMessage}
              disabled={!newMessage.trim()}
              className="bg-primary hover:bg-primary/90 text-primary-foreground"
            >
              <Send className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
