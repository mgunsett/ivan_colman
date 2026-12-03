import { useEffect, useRef, useState } from 'react'
import { Box, Flex, Text } from '@chakra-ui/react'
import { FaInstagram, FaYoutube } from 'react-icons/fa'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

import { playerData } from '../../data/playerData'
import useScrubReveal from '../../hooks/useScrubReveal'
import { VideoCard } from './VideoCard'

gsap.registerPlugin(ScrollTrigger)

// ─── Videos · "Programa con ficha" ───────────────────────────────────
// Arriba: el compacto de YouTube (portada → embed nocookie al tocar) con su
// ficha al costado. Abajo: los reels de Instagram. En desktop cada reel lleva
// el año en contorno vertical; en celular y tablet los reels pasan a un
// slider y el año va en una etiqueta dentro de la card (no ocupa ancho).

const EASE = 'cubic-bezier(0.23,1,0.32,1)'
const HOVER = '@media (hover: hover) and (pointer: fine)'
const FOCUS = { outline: '2px solid', outlineColor: 'brand.orange', outlineOffset: '4px' }

function PlayIcon({ size }) {
  return (
    <Box as="svg" viewBox="0 0 24 24" boxSize={size} ml="4px" aria-hidden="true">
      <path fill="currentColor" d="M7 4.5v15l13-7.5z" />
    </Box>
  )
}

function HighlightPlayer({ hl, playing, onPlay }) {
  const name = playerData.shortName ?? playerData.displayName
  return (
    <Box
      position="relative"
      w="100%"
      maxW="min(100%, calc(72vh * 16 / 9))"
      borderRadius={{ base: '14px', lg: '16px' }}
      overflow="hidden"
      bg="#0c0b0a"
      boxShadow="0 30px 60px rgba(26,22,18,0.22)"
      sx={{
        aspectRatio: '16 / 9',
        isolation: 'isolate',
        [HOVER]: {
          '&:hover .hl-cover': { transform: 'scale(1.04)' },
          '&:hover .hl-play': { transform: 'scale(1.08)' },
        },
      }}
    >
      {playing ? (
        <Box
          as="iframe"
          src={`https://www.youtube-nocookie.com/embed/${hl.youtubeId}?autoplay=1&rel=0&modestbranding=1&playsinline=1`}
          title={`${hl.title} — ${name}`}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          position="absolute"
          inset={0}
          w="100%"
          h="100%"
          border={0}
        />
      ) : (
        <Box
          as="button"
          type="button"
          onClick={onPlay}
          aria-label={`Reproducir ${hl.title} de ${name}`}
          position="absolute"
          inset={0}
          w="100%"
          h="100%"
          cursor="pointer"
          textAlign="left"
          _focusVisible={{ ...FOCUS, outlineOffset: '-4px' }}
        >
          <Box
            as="img"
            className="hl-cover"
            src={hl.cover}
            alt=""
            position="absolute"
            inset={0}
            w="100%"
            h="100%"
            objectFit="cover"
            objectPosition={hl.coverPos ?? 'center'}
            transition={`transform .7s ${EASE}`}
          />
          <Box position="absolute" inset={0}
               bg="linear-gradient(180deg, rgba(12,11,10,.35) 0%, rgba(12,11,10,0) 35%, rgba(12,11,10,.75) 100%)" />

          <Flex position="absolute" top={{ base: 3, md: 4 }} left={{ base: 3, md: 4 }} align="center" gap={2}
                px="10px" py="6px" borderRadius="6px" bg="rgba(12,11,10,.55)" color="#FCF7F0"
                sx={{ backdropFilter: 'blur(6px)' }}>
            <Box as={FaYoutube} boxSize="15px" color="#FF4D4D" />
            <Text fontFamily="heading" fontWeight={700} fontSize="11px" letterSpacing="0.08em">{hl.source}</Text>
          </Flex>

          <Flex
            className="hl-play"
            position="absolute"
            top="50%"
            left="50%"
            w={{ base: '60px', md: '84px' }}
            h={{ base: '60px', md: '84px' }}
            mt={{ base: '-30px', md: '-42px' }}
            ml={{ base: '-30px', md: '-42px' }}
            borderRadius="full"
            bg="brand.dorado"
            color="#1A1612"
            align="center"
            justify="center"
            boxShadow="0 12px 30px rgba(0,0,0,.35)"
            transition={`transform .4s ${EASE}`}
          >
            <PlayIcon size={{ base: '24px', md: '32px' }} />
          </Flex>

          <Box position="absolute" left={{ base: 4, md: 6 }} bottom={{ base: 3, md: 5 }} right={4} color="#FCF7F0">
            <Text fontFamily="heading" fontWeight={700} textTransform="uppercase" lineHeight={1}
                  fontSize={{ base: '18px', md: '26px' }}>
              {hl.title}
            </Text>
            <Text mt={1.5} fontSize={{ base: '11px', md: '12px' }} opacity={0.8}>Video principal en YouTube</Text>
          </Box>
        </Box>
      )}
    </Box>
  )
}

function Ficha({ hl, onPlay }) {
  return (
    <Flex direction="column" justify="center" minW={0}>
      <Flex align="center" gap={2} color="brand.orange">
        <Box as={FaYoutube} boxSize="14px" />
        <Text fontFamily="heading" fontWeight={700} fontSize="12px" letterSpacing="0.12em">
          Video principal · {hl.source}
        </Text>
      </Flex>
      <Text as="h3" mt={3} fontFamily="heading" fontWeight={700} textTransform="uppercase" color="brand.amber"
            lineHeight={0.95} letterSpacing="-0.01em" fontSize="clamp(32px, 3.8vw, 58px)">
        {hl.title}
      </Text>
      <Text mt={4} color="brand.brownLight" opacity={0.8} fontSize={{ base: '15px', lg: '16px' }} lineHeight={1.6} maxW="46ch">
        {hl.text}
      </Text>
      {hl.tags?.length > 0 && (
        <Flex as="ul" listStyleType="none" m={0} mt={5} wrap="wrap" gap={2}>
          {hl.tags.map((t) => (
            <Text as="li" key={t} px="12px" py="6px" borderRadius="full" border="1px solid" borderColor="brand.amberLight"
                  fontFamily="heading" fontWeight={700} fontSize="11px" letterSpacing="0.06em" color="brand.amber">
              {t}
            </Text>
          ))}
        </Flex>
      )}
      <Flex mt={7} gap={3} wrap="wrap">
        <Flex
          as="button"
          type="button"
          onClick={onPlay}
          align="center"
          gap={2.5}
          h="48px"
          px="22px"
          borderRadius="10px"
          bg="brand.amber"
          color="#FCF7F0"
          fontFamily="heading"
          fontWeight={700}
          fontSize="13px"
          letterSpacing="0.06em"
          transition={`transform .16s ${EASE}, background-color .3s ${EASE}`}
          _active={{ transform: 'scale(0.97)' }}
          _focusVisible={FOCUS}
          sx={{ [HOVER]: { '&:hover': { bg: 'brand.orangeDark' } } }}
        >
          <PlayIcon size="14px" />Reproducir
        </Flex>
        <Flex
          as="a"
          href={`https://www.youtube.com/watch?v=${hl.youtubeId}`}
          target="_blank"
          rel="noopener noreferrer"
          align="center"
          gap={2.5}
          h="48px"
          px="22px"
          borderRadius="10px"
          border="1.5px solid"
          borderColor="brand.amber"
          color="brand.amber"
          fontFamily="heading"
          fontWeight={700}
          fontSize="13px"
          letterSpacing="0.06em"
          transition={`transform .16s ${EASE}, border-color .3s ${EASE}, color .3s ${EASE}`}
          _active={{ transform: 'scale(0.97)' }}
          _focusVisible={FOCUS}
          sx={{ [HOVER]: { '&:hover': { borderColor: 'brand.orange', color: 'brand.orange' } } }}
        >
          <Box as={FaYoutube} boxSize="16px" />Ver en YouTube
        </Flex>
      </Flex>
    </Flex>
  )
}

export default function VideosSection() {
  const hl = playerData.highlight
  const videos = playerData.videos ?? []
  const ig = playerData.socialMedia?.find((s) => s.label === 'Instagram')
  const [playing, setPlaying] = useState(false)

  const sectionRef = useRef(null)
  const headerRef = useRef(null)

  useScrubReveal(sectionRef, {
    elements: [{ ref: headerRef, fromVars: { y: 50, opacity: 0 }, vars: { y: 0, opacity: 1 } }],
    start: 'top 80%',
    end: 'top 40%',
  })

  // Una sola entrada coordinada: compacto, ficha y fila de reels.
  useEffect(() => {
    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        const items = gsap.utils.toArray('.vid-reveal')
        if (!items.length) return
        gsap.fromTo(items, { opacity: 0, y: 32 }, {
          opacity: 1, y: 0, duration: 1, ease: 'expo.out', stagger: 0.12,
          scrollTrigger: { trigger: items[0], start: 'top 85%', once: true },
        })
      }, sectionRef)
      return () => ctx.revert()
    })
    return () => mm.revert()
  }, [])

  const hasHl = Boolean(hl?.youtubeId)
  if (!hasHl && !videos.length) return null

  return (
    <Box
      as="section"
      id="videos"
      ref={sectionRef}
      aria-labelledby="videos-title"
      position="relative"
      bg="brand.dark"
      px={{ base: 4, md: 8, lg: 10 }}
      py={{ base: 20, md: 24, lg: 28 }}
      sx={{ overflow: 'clip' }}
    >
      <Box maxW="1400px" w="100%" mx="auto">
        <Box ref={headerRef} mb={{ base: 8, md: 12 }}>
          <Text fontFamily="mono" fontSize="10px" color="brand.bone" textTransform="uppercase" letterSpacing="0.28em">
            Highlights
          </Text>
          <Text as="h2" id="videos-title" fontFamily="heading" fontWeight="bold"
                fontSize={{ base: '4xl', lg: '5xl' }} color="brand.amber" lineHeight={1} mt={2}>
            Videos
          </Text>
        </Box>

        {hasHl && (
          <Box
            display="grid"
            gridTemplateColumns={{ base: '1fr', lg: 'minmax(0,1.7fr) minmax(0,1fr)' }}
            gap={{ base: 8, lg: 12 }}
            alignItems="center"
          >
            <Box className="vid-reveal">
              <HighlightPlayer hl={hl} playing={playing} onPlay={() => setPlaying(true)} />
            </Box>
            <Box className="vid-reveal">
              <Ficha hl={hl} onPlay={() => setPlaying(true)} />
            </Box>
          </Box>
        )}

        {videos.length > 0 && (
          <Box className="vid-reveal" mt={hasHl ? { base: 14, md: 16, lg: 20 } : 0}>
            <Flex justify="space-between" align="baseline" gap={4} pb={4} mb={{ base: 5, lg: 8 }}
                  borderBottom="1px solid" borderColor="brand.amberLight">
              <Text as="h3" fontFamily="heading" fontWeight={700} fontSize={{ base: '14px', md: '15px' }}
                    letterSpacing="0.2em" textTransform="uppercase" color="brand.amber">
                Reels de Instagram
              </Text>
              {ig && (
                <Flex as="a" href={ig.url} target="_blank" rel="noopener noreferrer" align="center" gap={2}
                      fontFamily="heading" fontWeight={700} fontSize="13px" color="brand.orange"
                      transition={`color .3s ${EASE}`} _focusVisible={FOCUS}
                      sx={{ [HOVER]: { '&:hover': { color: 'brand.amber' } } }}>
                  <Box as={FaInstagram} boxSize="15px" />{ig.handle}
                </Flex>
              )}
            </Flex>

            {/* celular/tablet: slider horizontal · desktop: 3 columnas con el año en contorno */}
            <Box
              as="ul"
              listStyleType="none"
              m={0}
              display={{ base: 'flex', lg: 'grid' }}
              gridTemplateColumns={{ lg: `repeat(${videos.length}, auto)` }}
              justifyContent={{ lg: 'space-between' }}
              gap={{ base: 3, md: 4, lg: '22px' }}
              overflowX={{ base: 'auto', lg: 'visible' }}
              mr={{ base: -4, md: -8, lg: 0 }}
              pr={{ base: 4, md: 8, lg: 0 }}
              pb={{ base: 10, lg: 0 }}
              mb={{ base: -8, lg: 0 }}
              sx={{
                scrollSnapType: { base: 'x mandatory', lg: 'none' },
                scrollbarWidth: 'none',
                '&::-webkit-scrollbar': { display: 'none' },
              }}
            >
              {videos.map((v, i) => (
                <Box
                  as="li"
                  key={v.id}
                  flex={{ base: '0 0 46%', md: '0 0 31%', lg: 'initial' }}
                  minW={0}
                  display={{ base: 'block', lg: 'grid' }}
                  gridTemplateColumns={{ lg: 'auto minmax(0,1fr)' }}
                  gap={{ lg: 3 }}
                  alignItems="end"
                  sx={{ scrollSnapAlign: 'start' }}
                >
                  {v.year && (
                    <Text
                      aria-hidden="true"
                      display={{ base: 'none', lg: 'block' }}
                      fontFamily="heading"
                      fontWeight={700}
                      fontSize="64px"
                      lineHeight={0.8}
                      color="transparent"
                      sx={{
                        WebkitTextStrokeWidth: '1.5px',
                        WebkitTextStrokeColor: '#A67C4A',
                        writingMode: 'vertical-rl',
                        transform: 'rotate(180deg)',
                      }}
                    >
                      {String(v.year).slice(-2)}
                    </Text>
                  )}
                  <Box w={{ base: '100%', lg: 'auto' }} h={{ lg: 'min(560px, 70vh)' }} sx={{ aspectRatio: '9 / 16' }}>
                    <VideoCard video={v} index={i} variant="reel" />
                  </Box>
                </Box>
              ))}
            </Box>
          </Box>
        )}
      </Box>
    </Box>
  )
}
